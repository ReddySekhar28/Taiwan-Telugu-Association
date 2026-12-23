```php
<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

// ========================================
// ADMIN LOGIN
// ========================================

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['error' => 'Method not allowed.']);
}

$d = getJsonBody();

$email = trim((string) ($d['email'] ?? ''));
$pass = (string) ($d['password'] ?? '');

if ($email === '' || $pass === '') {
    respond(400, [
        'error' => 'Email and password are required.'
    ]);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(400, [
        'error' => 'Please provide a valid email address.'
    ]);
}

// ========================================
// FIND ADMIN ACCOUNT
// ========================================

$stmt = getDB()->prepare(
    'SELECT id, username, email, password_hash, role
     FROM admins
     WHERE email = ?
     LIMIT 1'
);

$stmt->execute([$email]);

$admin = $stmt->fetch();

if (
    !$admin ||
    !password_verify($pass, $admin['password_hash'])
) {
    respond(401, [
        'error' => 'Invalid email or password.'
    ]);
}

// ========================================
// VERIFY ADMIN ROLE
// ========================================

if (!in_array($admin['role'], ['admin', 'editor'], true)) {
    respond(403, [
        'error' => 'Insufficient permissions.'
    ]);
}

// ========================================
// GENERATE AUTHENTICATION TOKEN
// ========================================

$secret = getAdminSecret();

$payload = [
    'id' => (int) $admin['id'],
    'role' => $admin['role'],
    'exp' => time() + 86400
];

$payloadJson = json_encode($payload);

if ($payloadJson === false) {
    respond(500, [
        'error' => 'Unable to create authentication token.'
    ]);
}

$payloadB64 = base64_encode($payloadJson);

$signature = hash_hmac(
    'sha256',
    $payloadB64,
    $secret
);

$token = $payloadB64 . '.' . $signature;

// ========================================
// LOGIN RESPONSE
// ========================================

respond(200, [
    'token' => $token,
    'admin' => [
        'id' => (int) $admin['id'],
        'username' => $admin['username'],
        'email' => $admin['email'],
        'role' => $admin['role']
    ]
]);
```