<?php

namespace App;

final class Support
{
    public static function json(mixed $payload, int $status = 200): void
    {
        http_response_code($status);
        header('Content-Type: application/json');
        echo json_encode($payload, JSON_UNESCAPED_SLASHES);
    }

    public static function body(): array
    {
        $raw = file_get_contents('php://input') ?: '{}';
        $data = json_decode($raw, true);
        return is_array($data) ? $data : [];
    }

    public static function id(): string
    {
        return bin2hex(random_bytes(16));
    }

    public static function now(): string
    {
        return gmdate('Y-m-d H:i:s');
    }

    public static function passwordHash(string $password): string
    {
        return hash('sha256', 'bug-tracking-management-system-salt:' . $password);
    }

    public static function token(string $email): string
    {
        return base64_encode($email . ':bug-tracking-management-system:' . Database::env('JWT_SECRET', 'change-me-in-production'));
    }
}
