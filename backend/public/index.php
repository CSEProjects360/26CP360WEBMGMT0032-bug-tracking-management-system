<?php

spl_autoload_register(function (string $class): void {
    $prefix = 'App\\';
    if (!str_starts_with($class, $prefix)) {
        return;
    }
    $path = __DIR__ . '/../app/' . str_replace('\\', '/', substr($class, strlen($prefix))) . '.php';
    if (file_exists($path)) {
        require $path;
    }
});

use App\Database;
use App\Migrations;
use App\Seeder;
use App\Support;

if (PHP_SAPI === 'cli') {
    $task = $argv[1] ?? '';
    $pdo = Database::pdo();
    Migrations::migrate($pdo);
    if ($task === 'migrate') {
        echo "[migrate] schema synchronized\n";
        exit(0);
    }
    if ($task === 'seed') {
        Seeder::seed($pdo);
        echo "[seed] completed\n";
        exit(0);
    }
    fwrite(STDERR, "Usage: php public/index.php migrate|seed\n");
    exit(1);
}

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

try {
    if ($path === '/api/health' && $method === 'GET') {
        Support::json(['status' => 'ok', 'service' => 'bug-tracking-management-system-api']);
        return;
    }

    if ($path === '/api/docs-json' && $method === 'GET') {
        Support::json(openApiSpec());
        return;
    }

    if ($path === '/api/docs' && $method === 'GET') {
        header('Content-Type: text/html');
        echo '<!doctype html><title>Bug Tracking Management System API</title><h1>Bug Tracking Management System API</h1><p>Swagger UI compatible OpenAPI endpoint: <a href="/api/docs-json">/api/docs-json</a></p>';
        return;
    }

    $pdo = Database::pdo();
    Migrations::migrate($pdo);

    if ($path === '/api/auth/login' && $method === 'POST') {
        $body = Support::body();
        $stmt = $pdo->prepare('SELECT * FROM users WHERE email = :email LIMIT 1');
        $stmt->execute(['email' => $body['email'] ?? '']);
        $user = $stmt->fetch();
        if (!$user || !hash_equals($user['password_hash'], Support::passwordHash($body['password'] ?? ''))) {
            Support::json(['message' => 'Invalid credentials'], 401);
            return;
        }
        Support::json(['accessToken' => Support::token($user['email']), 'user' => sanitizeUser($user)]);
        return;
    }

    if ($path === '/api/categories') {
        handleNamed($pdo, 'categories', 'category', $method);
        return;
    }

    if ($path === '/api/departments') {
        handleNamed($pdo, 'departments', 'department', $method);
        return;
    }

    if ($path === '/api/records') {
        if ($method === 'GET') {
            Support::json(listRows($pdo, 'records'));
            return;
        }
        $body = Support::body();
        $row = [
            'id' => Support::id(),
            'title' => $body['title'] ?? 'Untitled Record',
            'description' => $body['description'] ?? '',
            'category_id' => $body['categoryId'] ?? null,
            'department_id' => $body['departmentId'] ?? null,
            'status' => $body['status'] ?? 'active',
        ];
        Seeder::insert($pdo, 'records', $row);
        audit($pdo, 'create', 'record', $row['id'], $row);
        Support::json(recordToApi($row), 201);
        return;
    }

    if ($path === '/api/transactions') {
        if ($method === 'GET') {
            Support::json(array_map('transactionToApi', listRows($pdo, 'transactions', false)));
            return;
        }
        $body = Support::body();
        $row = [
            'id' => Support::id(),
            'record_id' => $body['recordId'] ?? null,
            'type' => $body['type'] ?? 'credit',
            'amount' => (float) ($body['amount'] ?? 0),
            'note' => $body['note'] ?? '',
            'created_at' => Support::now(),
        ];
        Seeder::insert($pdo, 'transactions', $row);
        audit($pdo, 'create', 'transaction', $row['id'], $row);
        Support::json(transactionToApi($row), 201);
        return;
    }

    if ($path === '/api/users' && $method === 'GET') {
        Support::json(array_map('sanitizeUser', listRows($pdo, 'users', false)));
        return;
    }

    if ($path === '/api/roles' && $method === 'GET') {
        Support::json(listRows($pdo, 'roles', false));
        return;
    }

    if ($path === '/api/reports/summary' && $method === 'GET') {
        Support::json([
            'records' => Seeder::count($pdo, 'records'),
            'categories' => Seeder::count($pdo, 'categories'),
            'departments' => Seeder::count($pdo, 'departments'),
            'transactions' => Seeder::count($pdo, 'transactions'),
        ]);
        return;
    }

    if ($path === '/api/audit-logs' && $method === 'GET') {
        Support::json(listRows($pdo, 'audit_logs', true, 'timestamp DESC'));
        return;
    }

    Support::json(['message' => 'Not found'], 404);
} catch (Throwable $error) {
    Support::json(['message' => $error->getMessage()], 500);
}

function handleNamed(PDO $pdo, string $table, string $entity, string $method): void
{
    if ($method === 'GET') {
        Support::json(listRows($pdo, $table));
        return;
    }
    $body = Support::body();
    $row = ['id' => Support::id(), 'name' => $body['name'] ?? 'Untitled', 'description' => $body['description'] ?? ''];
    Seeder::insert($pdo, $table, $row);
    audit($pdo, 'create', $entity, $row['id'], $row);
    Support::json($row, 201);
}

function listRows(PDO $pdo, string $table, bool $allowPagination = true, string $order = ''): array
{
    $page = isset($_GET['page']) ? max(1, (int) $_GET['page']) : null;
    $limit = isset($_GET['limit']) ? min(100, max(1, (int) $_GET['limit'])) : 10;
    $orderSql = $order ? " ORDER BY {$order}" : '';
    if (!$allowPagination || $page === null) {
        return normalizeRows($table, $pdo->query("SELECT * FROM {$table}{$orderSql}")->fetchAll());
    }
    $total = Seeder::count($pdo, $table);
    $offset = ($page - 1) * $limit;
    $rows = $pdo->query("SELECT * FROM {$table}{$orderSql} LIMIT {$limit} OFFSET {$offset}")->fetchAll();
    return [
        'data' => normalizeRows($table, $rows),
        'meta' => ['page' => $page, 'limit' => $limit, 'total' => $total, 'totalPages' => max(1, (int) ceil($total / $limit))],
    ];
}

function normalizeRows(string $table, array $rows): array
{
    if ($table === 'records') {
        return array_map('recordToApi', $rows);
    }
    if ($table === 'transactions') {
        return array_map('transactionToApi', $rows);
    }
    if ($table === 'users') {
        return array_map('sanitizeUser', $rows);
    }
    return $rows;
}

function recordToApi(array $row): array
{
    $row['categoryId'] = $row['category_id'] ?? null;
    $row['departmentId'] = $row['department_id'] ?? null;
    unset($row['category_id'], $row['department_id']);
    return $row;
}

function transactionToApi(array $row): array
{
    $row['recordId'] = $row['record_id'] ?? null;
    $row['createdAt'] = $row['created_at'] ?? null;
    unset($row['record_id'], $row['created_at']);
    return $row;
}

function sanitizeUser(array $user): array
{
    return [
        'id' => $user['id'],
        'email' => $user['email'],
        'displayName' => $user['display_name'],
        'roleId' => $user['role_id'],
    ];
}

function audit(PDO $pdo, string $action, string $entity, string $entityId, array $payload): void
{
    Seeder::insert($pdo, 'audit_logs', [
        'id' => Support::id(),
        'actor' => 'admin@example.com',
        'action' => $action,
        'entity' => $entity,
        'entity_id' => $entityId,
        'payload' => json_encode($payload, JSON_UNESCAPED_SLASHES),
        'timestamp' => Support::now(),
    ]);
}

function openApiSpec(): array
{
    return [
        'openapi' => '3.0.0',
        'info' => ['title' => 'Bug Tracking Management System API', 'version' => '1.0.0'],
        'paths' => [
            '/api/health' => ['get' => ['summary' => 'Health check']],
            '/api/auth/login' => ['post' => ['summary' => 'Admin login']],
            '/api/categories' => ['get' => ['summary' => 'List categories'], 'post' => ['summary' => 'Create category']],
            '/api/departments' => ['get' => ['summary' => 'List departments'], 'post' => ['summary' => 'Create department']],
            '/api/records' => ['get' => ['summary' => 'List records'], 'post' => ['summary' => 'Create record']],
            '/api/transactions' => ['get' => ['summary' => 'List transactions'], 'post' => ['summary' => 'Create transaction']],
            '/api/reports/summary' => ['get' => ['summary' => 'Summary reports']],
            '/api/audit-logs' => ['get' => ['summary' => 'Audit logs']],
        ],
    ];
}
