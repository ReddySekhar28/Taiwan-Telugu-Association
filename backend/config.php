```php
<?php
declare(strict_types=1);

error_reporting(E_ALL);
ini_set('display_errors', '0');

// ========================================
// CORS CONFIGURATION
// ========================================

$allowedOrigins = [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'https://dev.taiwantelugu.com',
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

if (in_array($origin, $allowedOrigins, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
}

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Max-Age: 600');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// ========================================
// LOCAL DATABASE DEFAULTS
// Production must use environment variables.
// ========================================

const DB_HOST = 'localhost';
const DB_NAME = 'tta_db';
const DB_USER = 'root';
const DB_PASS = '';

// ========================================
// ADMIN SECRET
// Never hardcode production credentials.
// ========================================

function getAdminSecret(): string {
    $secret = getenv('TTA_ADMIN_SECRET');

    if ($secret === false || strlen($secret) < 32) {
        respond(500, [
            'error' => 'Admin authentication is not configured securely.'
        ]);
    }

    return $secret;
}

// ========================================
// DATABASE CONNECTION
// ========================================

function getDB(): PDO {
    static $pdo = null;

    if ($pdo === null) {
        try {
            $host = getenv('TTA_DB_HOST') ?: DB_HOST;
            $name = getenv('TTA_DB_NAME') ?: DB_NAME;

            $user = getenv('TTA_DB_USER') !== false
                ? (string) getenv('TTA_DB_USER')
                : DB_USER;

            $pass = getenv('TTA_DB_PASS') !== false
                ? (string) getenv('TTA_DB_PASS')
                : DB_PASS;

            $dsn = 'mysql:host=' . $host
                . ';dbname=' . $name
                . ';charset=utf8mb4';

            $pdo = new PDO($dsn, $user, $pass, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ]);

        } catch (PDOException $e) {
            respond(500, [
                'error' => 'Database connection failed. Check the TTA database configuration.'
            ]);
        }
    }

    return $pdo;
}

// ========================================
// JSON RESPONSE
// ========================================

function respond(int $status, array $payload): void {
    http_response_code($status);

    echo json_encode(
        $payload,
        JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE
    );

    exit;
}

// ========================================
// JSON REQUEST BODY
// ========================================

function getJsonBody(): array {
    $raw = file_get_contents('php://input');

    if ($raw === false || trim($raw) === '') {
        return [];
    }

    $data = json_decode($raw, true);

    if (json_last_error() !== JSON_ERROR_NONE || !is_array($data)) {
        respond(400, [
            'error' => 'Invalid JSON payload.'
        ]);
    }

    return $data;
}

// ========================================
// ADMIN AUTHORIZATION
// ========================================

function requireAdmin(): void {
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';

    if (!preg_match('/^Bearer\s+(.+)$/i', trim($header), $matches)) {
        respond(401, [
            'error' => 'Unauthorized. Please log in.'
        ]);
    }

    $parts = explode('.', trim($matches[1]));

    if (count($parts) !== 2) {
        respond(401, [
            'error' => 'Invalid token.'
        ]);
    }

    [$payloadB64, $signature] = $parts;

    $expectedSignature = hash_hmac(
        'sha256',
        $payloadB64,
        getAdminSecret()
    );

    if (!hash_equals($expectedSignature, $signature)) {
        respond(401, [
            'error' => 'Invalid token.'
        ]);
    }

    $decoded = base64_decode($payloadB64, true);

    $payload = $decoded === false
        ? null
        : json_decode($decoded, true);

    if (
        !is_array($payload) ||
        (int) ($payload['exp'] ?? 0) < time()
    ) {
        respond(401, [
            'error' => 'Session expired. Please log in again.'
        ]);
    }

    if (!in_array($payload['role'] ?? '', ['admin', 'editor'], true)) {
        respond(403, [
            'error' => 'Insufficient permissions.'
        ]);
    }
}
```