<?php

namespace App;

use PDO;

final class Seeder
{
    public static function seed(PDO $pdo): void
    {
        $seed = json_decode(file_get_contents('config/seed.json') ?: '{}', true);
        $admin = $seed['admin'] ?? [];
        $roleName = $admin['role'] ?? 'admin';
        $role = self::first($pdo, 'roles', 'name', $roleName);
        if (!$role) {
            $role = ['id' => Support::id(), 'name' => $roleName, 'description' => 'Project administrator'];
            self::insert($pdo, 'roles', $role);
        }

        $email = $admin['email'] ?? 'admin@example.com';
        if (!self::first($pdo, 'users', 'email', $email)) {
            self::insert($pdo, 'users', [
                'id' => Support::id(),
                'email' => $email,
                'display_name' => $admin['displayName'] ?? 'System Admin',
                'password_hash' => Support::passwordHash($admin['password'] ?? 'Admin@123'),
                'role_id' => $role['id'],
            ]);
        }

        foreach (($seed['categories'] ?? []) as $name) {
            if (!self::first($pdo, 'categories', 'name', $name)) {
                self::insert($pdo, 'categories', ['id' => Support::id(), 'name' => $name, 'description' => "{$name} category"]);
            }
        }

        foreach (($seed['departments'] ?? []) as $name) {
            if (!self::first($pdo, 'departments', 'name', $name)) {
                self::insert($pdo, 'departments', ['id' => Support::id(), 'name' => $name, 'description' => "{$name} department"]);
            }
        }

        $category = self::any($pdo, 'categories');
        $department = self::any($pdo, 'departments');
        if (self::count($pdo, 'records') === 0) {
            foreach (($seed['records'] ?? []) as $item) {
                self::insert($pdo, 'records', [
                    'id' => Support::id(),
                    'title' => $item['title'] ?? 'Seed Record',
                    'description' => $item['description'] ?? '',
                    'category_id' => $category['id'] ?? null,
                    'department_id' => $department['id'] ?? null,
                    'status' => $item['status'] ?? 'active',
                ]);
            }
        }

        $record = self::any($pdo, 'records');
        if (self::count($pdo, 'transactions') === 0) {
            foreach (($seed['transactions'] ?? []) as $item) {
                self::insert($pdo, 'transactions', [
                    'id' => Support::id(),
                    'record_id' => $record['id'] ?? null,
                    'type' => $item['type'] ?? 'credit',
                    'amount' => (float) ($item['amount'] ?? 100),
                    'note' => $item['note'] ?? 'Seed transaction',
                    'created_at' => Support::now(),
                ]);
            }
        }

        self::insert($pdo, 'audit_logs', [
            'id' => Support::id(),
            'actor' => $email,
            'action' => 'seed',
            'entity' => 'project',
            'entity_id' => 'bug-tracking-management-system',
            'payload' => '{"source":"laravel-seed"}',
            'timestamp' => Support::now(),
        ]);
    }

    public static function first(PDO $pdo, string $table, string $column, string $value): ?array
    {
        $stmt = $pdo->prepare("SELECT * FROM {$table} WHERE {$column} = :value LIMIT 1");
        $stmt->execute(['value' => $value]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    public static function any(PDO $pdo, string $table): ?array
    {
        $row = $pdo->query("SELECT * FROM {$table} LIMIT 1")->fetch();
        return $row ?: null;
    }

    public static function count(PDO $pdo, string $table): int
    {
        return (int) $pdo->query("SELECT COUNT(*) AS total FROM {$table}")->fetch()['total'];
    }

    public static function insert(PDO $pdo, string $table, array $data): void
    {
        $columns = array_keys($data);
        $names = implode(', ', $columns);
        $params = ':' . implode(', :', $columns);
        $stmt = $pdo->prepare("INSERT INTO {$table} ({$names}) VALUES ({$params})");
        $stmt->execute($data);
    }
}
