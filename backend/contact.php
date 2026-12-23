<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';
$method = $_SERVER['REQUEST_METHOD'];
$pdo = getDB();
try {
    if ($method === 'GET') {
        requireAdmin();
        respond(200, ['messages' => $pdo->query('SELECT * FROM contact_messages ORDER BY created_at DESC')->fetchAll()]);
    }
    if ($method === 'POST') {
        $d = getJsonBody();
        $name = trim((string)($d['name'] ?? ''));
        $email = trim((string)($d['email'] ?? ''));
        $msg = trim((string)($d['message'] ?? ''));
        if (!$name || !filter_var($email, FILTER_VALIDATE_EMAIL) || !$msg) respond(400, ['error' => 'Valid name, email, and message are required.']);
        $pdo->prepare('INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)')->execute([$name, $email, trim((string)($d['subject'] ?? '')) ?: 'General Inquiry', $msg]);
        respond(201, ['id' => (int)$pdo->lastInsertId(), 'message' => 'Message sent!']);
    }
    respond(405, ['error' => 'Method not allowed.']);
} catch (PDOException $e) {
    respond(500, ['error' => 'Database error while saving message.']);
}
