<?php

namespace App;

use PDO;

final class Migrations
{
    public static function migrate(PDO $pdo): void
    {
        $varchar = 'VARCHAR(255)';
        $text = 'TEXT';
        $number = 'DOUBLE PRECISION';
        if (Database::env('DB_TYPE', 'postgres') === 'mysql') {
            $number = 'DOUBLE';
        }

        self::exec($pdo, "CREATE TABLE IF NOT EXISTS roles (
            id VARCHAR(64) PRIMARY KEY,
            name {$varchar} UNIQUE NOT NULL,
            description {$text}
        )");

        self::exec($pdo, "CREATE TABLE IF NOT EXISTS users (
            id VARCHAR(64) PRIMARY KEY,
            email {$varchar} UNIQUE NOT NULL,
            display_name {$varchar} NOT NULL,
            password_hash {$varchar} NOT NULL,
            role_id VARCHAR(64) NOT NULL
        )");

        self::exec($pdo, "CREATE TABLE IF NOT EXISTS categories (
            id VARCHAR(64) PRIMARY KEY,
            name {$varchar} UNIQUE NOT NULL,
            description {$text}
        )");

        self::exec($pdo, "CREATE TABLE IF NOT EXISTS departments (
            id VARCHAR(64) PRIMARY KEY,
            name {$varchar} UNIQUE NOT NULL,
            description {$text}
        )");

        self::exec($pdo, "CREATE TABLE IF NOT EXISTS records (
            id VARCHAR(64) PRIMARY KEY,
            title {$varchar} NOT NULL,
            description {$text},
            category_id VARCHAR(64),
            department_id VARCHAR(64),
            status VARCHAR(80)
        )");

        self::exec($pdo, "CREATE TABLE IF NOT EXISTS transactions (
            id VARCHAR(64) PRIMARY KEY,
            record_id VARCHAR(64),
            type VARCHAR(120) NOT NULL,
            amount {$number},
            note {$text},
            created_at {$varchar}
        )");

        self::exec($pdo, "CREATE TABLE IF NOT EXISTS audit_logs (
            id VARCHAR(64) PRIMARY KEY,
            actor {$varchar},
            action VARCHAR(120) NOT NULL,
            entity VARCHAR(120) NOT NULL,
            entity_id {$varchar},
            payload {$text},
            timestamp {$varchar}
        )");
    }

    private static function exec(PDO $pdo, string $sql): void
    {
        $pdo->exec(preg_replace('/\s+/', ' ', trim($sql)));
    }
}
