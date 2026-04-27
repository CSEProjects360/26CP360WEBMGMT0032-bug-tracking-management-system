<?php

namespace App;

use PDO;
use Throwable;

final class Database
{
    private static ?PDO $pdo = null;

    public static function pdo(): PDO
    {
        if (self::$pdo !== null) {
            return self::$pdo;
        }

        $attempts = (int) ($_ENV['DB_CONNECT_ATTEMPTS'] ?? getenv('DB_CONNECT_ATTEMPTS') ?: 30);
        $delayMs = (int) ($_ENV['DB_CONNECT_DELAY_MS'] ?? getenv('DB_CONNECT_DELAY_MS') ?: 2000);
        $lastError = null;

        for ($attempt = 1; $attempt <= $attempts; $attempt += 1) {
            try {
                self::$pdo = self::connect();
                self::$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
                self::$pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
                return self::$pdo;
            } catch (Throwable $error) {
                $lastError = $error;
                if ($attempt < $attempts) {
                    fwrite(STDERR, "[database] connection attempt {$attempt}/{$attempts} failed: {$error->getMessage()}\n");
                    usleep($delayMs * 1000);
                }
            }
        }

        throw $lastError;
    }

    private static function connect(): PDO
    {
        $type = self::env('DB_TYPE', 'postgres');
        if ($type === 'sqlite') {
            $path = self::env('DB_SQLITE_PATH', './data/bug-tracking-management-system.sqlite');
            $dir = dirname($path);
            if (!is_dir($dir)) {
                mkdir($dir, 0777, true);
            }
            return new PDO("sqlite:{$path}");
        }

        $host = self::env('DB_HOST', 'localhost');
        $port = self::env('DB_PORT', $type === 'mysql' ? '3306' : '5432');
        $name = self::env('DB_NAME', 'student_factory');
        $user = self::env('DB_USER', $type === 'mysql' ? 'student_factory' : 'postgres');
        $password = self::env('DB_PASSWORD', $type === 'mysql' ? 'mysql' : 'postgres');

        if ($type === 'mysql') {
            return new PDO("mysql:host={$host};port={$port};dbname={$name};charset=utf8mb4", $user, $password);
        }

        return new PDO("pgsql:host={$host};port={$port};dbname={$name}", $user, $password);
    }

    public static function env(string $key, string $fallback = ''): string
    {
        $value = $_ENV[$key] ?? getenv($key);
        return $value === false || $value === null || $value === '' ? $fallback : (string) $value;
    }
}
