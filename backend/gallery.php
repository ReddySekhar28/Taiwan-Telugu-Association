<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';
$method = $_SERVER['REQUEST_METHOD'];
$pdo = getDB();
try {
    if ($method === 'GET') {
        $cat = trim((string)($_GET['category'] ?? ''));
        if ($cat && $cat !== 'All') {
            $stmt = $pdo->prepare('SELECT g.*, e.title_en AS event_title FROM gallery_photos g LEFT JOIN events e ON e.id = g.event_id WHERE g.category = ? ORDER BY g.uploaded_at DESC');
            $stmt->execute([$cat]);
        } else {
            $stmt = $pdo->query('SELECT g.*, e.title_en AS event_title FROM gallery_photos g LEFT JOIN events e ON e.id = g.event_id ORDER BY g.uploaded_at DESC');
        }
        respond(200, ['photos' => $stmt->fetchAll()]);
    }
    requireAdmin();
    if ($method === 'POST') {
        $d = getJsonBody();
        $url = trim((string)($d['image_url'] ?? ''));
        if (!$url) respond(400, ['error' => 'image_url is required.']);
        $pdo->prepare('INSERT INTO gallery_photos (event_id, title, category, image_url) VALUES (?, ?, ?, ?)')->execute([!empty($d['event_id']) ? (int)$d['event_id'] : null, trim((string)($d['title'] ?? 'TTA Event Photo')), trim((string)($d['category'] ?? 'Cultural')), $url]);
        respond(201, ['id' => (int)$pdo->lastInsertId(), 'message' => 'Photo added.']);
    }
    if ($method === 'DELETE') {
        $id = (int)($_GET['id'] ?? 0);
        if ($id <= 0) respond(400, ['error' => 'Valid photo id is required.']);
        $find = $pdo->prepare('SELECT image_url FROM gallery_photos WHERE id = ? LIMIT 1');
        $find->execute([$id]);
        $row = $find->fetch();
        if ($row && str_starts_with($row['image_url'], '/backend/uploads/')) {
            $fp = __DIR__ . '/uploads/' . basename($row['image_url']);
            if (is_file($fp)) unlink($fp);
        }
        $pdo->prepare('DELETE FROM gallery_photos WHERE id = ?')->execute([$id]);
        respond(200, ['message' => 'Photo deleted.']);
    }
    respond(405, ['error' => 'Method not allowed.']);
} catch (PDOException $e) {
    respond(500, ['error' => 'Database error while processing gallery.']);
}
