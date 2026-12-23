<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';
$method = $_SERVER['REQUEST_METHOD'];
$pdo = getDB();
try {
    if ($method === 'GET') {
        $status = $_GET['status'] ?? null;
        if ($status && in_array($status, ['upcoming', 'completed', 'cancelled'], true)) {
            $stmt = $pdo->prepare('SELECT * FROM events WHERE status = ? ORDER BY event_date ASC');
            $stmt->execute([$status]);
        } else {
            $stmt = $pdo->query('SELECT * FROM events ORDER BY event_date DESC');
        }
        respond(200, ['events' => $stmt->fetchAll()]);
    }
    requireAdmin();
    if ($method === 'POST') {
        $d = getJsonBody();
        if (empty($d['title_en']) || empty($d['event_date']) || empty($d['location'])) respond(400, ['error' => 'title_en, event_date, and location are required.']);
        $stmt = $pdo->prepare('INSERT INTO events (title_en, title_te, category, event_date, event_end_date, event_time, location, description_en, description_te, poster_url, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
        $stmt->execute([trim($d['title_en']), $d['title_te'] ?? null, $d['category'] ?? 'Festival', $d['event_date'], !empty($d['event_end_date']) ? $d['event_end_date'] : null, $d['event_time'] ?? null, trim($d['location']), $d['description_en'] ?? null, $d['description_te'] ?? null, $d['poster_url'] ?? null, $d['status'] ?? 'upcoming']);
        respond(201, ['id' => (int)$pdo->lastInsertId(), 'message' => 'Event created.']);
    }
    if ($method === 'PUT' || $method === 'PATCH') {
        $d = getJsonBody();
        $id = (int)($d['id'] ?? $_GET['id'] ?? 0);
        if ($id <= 0) respond(400, ['error' => 'Valid event id is required.']);
        $allowed = ['title_en','title_te','category','event_date','event_end_date','event_time','location','description_en','description_te','poster_url','registration_open','status'];
        $fields = []; $values = [];
        foreach ($allowed as $col) { if (array_key_exists($col, $d)) { $fields[] = "$col = ?"; $values[] = $d[$col]; } }
        if (!$fields) respond(400, ['error' => 'No valid fields provided.']);
        $values[] = $id;
        $pdo->prepare('UPDATE events SET ' . implode(', ', $fields) . ' WHERE id = ?')->execute($values);
        respond(200, ['message' => 'Event updated.']);
    }
    if ($method === 'DELETE') {
        $id = (int)($_GET['id'] ?? 0);
        if ($id <= 0) respond(400, ['error' => 'Valid event id is required.']);
        $pdo->prepare('DELETE FROM events WHERE id = ?')->execute([$id]);
        respond(200, ['message' => 'Event deleted.']);
    }
    respond(405, ['error' => 'Method not allowed.']);
} catch (PDOException $e) {
    respond(500, ['error' => 'Database error while processing event.']);
}
