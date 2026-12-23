<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(405, ['error' => 'Method not allowed.']);
requireAdmin();
if (empty($_FILES['photo']) || $_FILES['photo']['error'] !== UPLOAD_ERR_OK) respond(400, ['error' => 'No valid photo uploaded.']);
$file = $_FILES['photo'];
if ($file['size'] > 5 * 1024 * 1024) respond(400, ['error' => 'File exceeds 5 MB limit.']);
$mime = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
$allowed = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];
if (!isset($allowed[$mime])) respond(400, ['error' => 'Only JPG, PNG, and WebP allowed.']);
$dir = __DIR__ . '/uploads/';
if (!is_dir($dir) && !mkdir($dir, 0755, true)) respond(500, ['error' => 'Failed to create uploads dir.']);
$name = 'tta_' . bin2hex(random_bytes(8)) . '.' . $allowed[$mime];
if (!move_uploaded_file($file['tmp_name'], $dir . $name)) respond(500, ['error' => 'Failed to save photo.']);
$url = '/backend/uploads/' . $name;
if (!empty($_POST['add_to_gallery'])) {
    getDB()->prepare('INSERT INTO gallery_photos (event_id, title, category, image_url) VALUES (?, ?, ?, ?)')->execute([!empty($_POST['event_id']) ? (int)$_POST['event_id'] : null, trim((string)($_POST['title'] ?? 'TTA Event Photo')), trim((string)($_POST['category'] ?? 'Cultural')), $url]);
}
respond(201, ['image_url' => $url, 'message' => 'Photo uploaded.']);
