<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';
$method = $_SERVER['REQUEST_METHOD'];
$pdo = getDB();
try {
    if ($method === 'GET') {
        $stmt = $pdo->query('SELECT * FROM announcements WHERE is_active = 1 ORDER BY publish_date DESC, id DESC');
        respond(200, ['announcements' => $stmt->fetchAll()]);
    }
    requireAdmin();
    if ($method === 'POST') {
        $d = getJsonBody();
        if (empty($d['title_en']) || empty($d['publish_date'])) respond(400, ['error' => 'title_en and publish_date are required.']);
        $pdo->prepare('INSERT INTO announcements (title_en, title_te, body_en, body_te, publish_date, is_active) VALUES (?, ?, ?, ?, ?, 1)')->execute([trim($d['title_en']), $d['title_te'] ?? null, $d['body_en'] ?? null, $d['body_te'] ?? null, $d['publish_date']]);
        respond(201, ['id' => (int)$pdo->lastInsertId(), 'message' => 'Announcement published.']);
    }
    if ($method === 'DELETE') {
        $id = (int)($_GET['id'] ?? 0);
        if ($id <= 0) respond(400, ['error' => 'Valid id is required.']);
        $pdo->prepare('DELETE FROM announcements WHERE id = ?')->execute([$id]);
        respond(200, ['message' => 'Announcement deleted.']);
    }
    respond(405, ['error' => 'Method not allowed.']);
} catch (PDOException $e) {
    respond(500, ['error' => 'Database error while processing announcements.']);
}
