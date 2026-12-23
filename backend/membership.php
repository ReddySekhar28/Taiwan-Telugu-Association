<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';
$method = $_SERVER['REQUEST_METHOD'];
$pdo = getDB();
try {
    if ($method === 'GET') {
        requireAdmin();
        respond(200, ['members' => $pdo->query('SELECT * FROM memberships ORDER BY created_at DESC')->fetchAll()]);
    }
    if ($method === 'POST') {
        $d = getJsonBody();
        $name = trim((string)($d['full_name'] ?? ''));
        $email = trim((string)($d['email'] ?? ''));
        if (!$name || !filter_var($email, FILTER_VALIDATE_EMAIL)) respond(400, ['error' => 'Valid full_name and email are required.']);
        $pdo->prepare('INSERT INTO memberships (full_name, email, phone, city_in_taiwan, interest_area) VALUES (?, ?, ?, ?, ?)')->execute([$name, $email, trim((string)($d['phone'] ?? '')) ?: null, trim((string)($d['city_in_taiwan'] ?? '')) ?: null, trim((string)($d['interest_area'] ?? '')) ?: null]);
        respond(201, ['id' => (int)$pdo->lastInsertId(), 'message' => 'Membership submitted!']);
    }
    respond(405, ['error' => 'Method not allowed.']);
} catch (PDOException $e) {
    if ($e->getCode() === '23000') respond(409, ['error' => 'This email is already registered.']);
    respond(500, ['error' => 'Database error while processing membership.']);
}
