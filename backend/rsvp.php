<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';
$method = $_SERVER['REQUEST_METHOD'];
$pdo = getDB();
try {
    if ($method === 'GET') {
        requireAdmin();
        $stmt = $pdo->query('SELECT r.*, e.title_en AS event_title FROM event_registrations r JOIN events e ON e.id = r.event_id ORDER BY r.created_at DESC');
        respond(200, ['registrations' => $stmt->fetchAll()]);
    }
    if ($method === 'POST') {
        $d = getJsonBody();
        $eventId = (int)($d['event_id'] ?? 0);
        $name = trim((string)($d['full_name'] ?? ''));
        $email = trim((string)($d['email'] ?? ''));
        $guests = max(1, min(20, (int)($d['guests_count'] ?? 1)));
        if ($eventId <= 0 || !$name || !filter_var($email, FILTER_VALIDATE_EMAIL)) respond(400, ['error' => 'Valid event_id, full_name, and email are required.']);
        $chk = $pdo->prepare('SELECT id, registration_open FROM events WHERE id = ? LIMIT 1');
        $chk->execute([$eventId]);
        $ev = $chk->fetch();
        if (!$ev) respond(404, ['error' => 'Event not found.']);
        if ((int)$ev['registration_open'] !== 1) respond(400, ['error' => 'Registration is closed.']);
        $pdo->prepare('INSERT INTO event_registrations (event_id, full_name, email, phone, guests_count, notes) VALUES (?, ?, ?, ?, ?, ?)')->execute([$eventId, $name, $email, trim((string)($d['phone'] ?? '')) ?: null, $guests, trim((string)($d['notes'] ?? '')) ?: null]);
        respond(201, ['id' => (int)$pdo->lastInsertId(), 'message' => 'RSVP confirmed!']);
    }
    respond(405, ['error' => 'Method not allowed.']);
} catch (PDOException $e) {
    respond(500, ['error' => 'Database error while processing RSVP.']);
}
