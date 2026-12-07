<?php
declare(strict_types=1);

/*
 * FTP/Apache implementation of the contact API.
 *
 * This file is copied to dist/api/contact.php by Vite. It deliberately keeps
 * secrets out of public responses. Prefer placing contact-config.php one
 * directory above the web root. FTP-only hosting can instead use the protected
 * private/contact-config.php location documented in FTP_CONTACT_DEPLOYMENT.md.
 */

const MAX_BODY_BYTES = 16384;
const MIN_COMPLETION_TIME_MS = 1500;
const MAX_FORM_AGE_MS = 86400000;
const INFO_EMAIL = 'info@salahuddinss.com.bh';

function respond(int $status, array $body, array $extraHeaders = []): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store, max-age=0');
    header('X-Content-Type-Options: nosniff');
    foreach ($extraHeaders as $name => $value) {
        header($name . ': ' . $value);
    }
    echo json_encode($body, JSON_UNESCAPED_SLASHES);
    exit;
}

function headerValue(string $name): string {
    // PHP exposes the entity headers without the HTTP_ prefix on Apache/FastCGI.
    if (strcasecmp($name, 'Content-Type') === 0 && isset($_SERVER['CONTENT_TYPE']) && is_string($_SERVER['CONTENT_TYPE'])) {
        return $_SERVER['CONTENT_TYPE'];
    }
    $key = 'HTTP_' . strtoupper(str_replace('-', '_', $name));
    return isset($_SERVER[$key]) && is_string($_SERVER[$key]) ? $_SERVER[$key] : '';
}

function cleanField(mixed $value, int $maxLength, int $minLength = 0, bool $required = false, bool $singleLine = false): string {
    if (!is_string($value)) {
        if ($required) {
            throw new InvalidArgumentException('Missing required field.');
        }
        return '';
    }

    $value = trim($value);
    if ($required && $value === '') {
        throw new InvalidArgumentException('Missing required field.');
    }
    if ($value !== '' && (mb_strlen($value, 'UTF-8') < $minLength || mb_strlen($value, 'UTF-8') > $maxLength)) {
        throw new InvalidArgumentException('Invalid field length.');
    }
    if (preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', $value) || ($singleLine && preg_match('/[\r\n]/u', $value))) {
        throw new InvalidArgumentException('Invalid field characters.');
    }
    return $value;
}

function validEmail(string $value): bool {
    return strlen($value) <= 254 && filter_var($value, FILTER_VALIDATE_EMAIL) !== false;
}

function validPhone(string $value): bool {
    if ($value === '') {
        return true;
    }
    $digits = preg_match_all('/\d/u', $value);
    return preg_match('/^[+\d][\d\s().-]*$/u', $value) === 1 && $digits >= 7 && $digits <= 15;
}

function html(string $value): string {
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function postRequest(string $url, array $headers, string $body, int $timeoutSeconds): array {
    if (!function_exists('curl_init')) {
        return [0, ''];
    }

    $curl = curl_init($url);
    curl_setopt_array($curl, [
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_POSTFIELDS => $body,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => $timeoutSeconds,
        CURLOPT_TIMEOUT => $timeoutSeconds,
    ]);
    $response = curl_exec($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    curl_close($curl);
    return [$status, is_string($response) ? $response : ''];
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['ok' => false], ['Allow' => 'POST']);
}

// A browser fetch from this same site always includes Origin. This prevents
// another website from submitting the form with a visitor's browser.
$host = headerValue('Host');
$https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || headerValue('X-Forwarded-Proto') === 'https';
$expectedOrigin = ($https ? 'https' : 'http') . '://' . $host;
if ($host === '' || !hash_equals($expectedOrigin, headerValue('Origin')) || (headerValue('Sec-Fetch-Site') !== '' && headerValue('Sec-Fetch-Site') !== 'same-origin')) {
    respond(403, ['ok' => false]);
}

if (!str_starts_with(strtolower(headerValue('Content-Type')), 'application/json')) {
    respond(415, ['ok' => false]);
}

$contentLength = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($contentLength > MAX_BODY_BYTES) {
    respond(400, ['ok' => false]);
}
$rawBody = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
if (!is_string($rawBody) || strlen($rawBody) > MAX_BODY_BYTES) {
    respond(400, ['ok' => false]);
}
$payload = json_decode($rawBody, true);
if (!is_array($payload) || array_is_list($payload)) {
    respond(400, ['ok' => false]);
}

if (is_string($payload['website'] ?? null) && trim($payload['website']) !== '') {
    respond(200, ['ok' => true]);
}

try {
    $fields = [
        'fullName' => cleanField($payload['fullName'] ?? null, 100, 0, true, true),
        'email' => strtolower(cleanField($payload['email'] ?? null, 254, 0, true, true)),
        'phone' => cleanField($payload['phone'] ?? null, 40, 0, false, true),
        'company' => cleanField($payload['company'] ?? null, 120, 0, false, true),
        'purpose' => cleanField($payload['purpose'] ?? null, 16, 0, true, true),
        'interest' => cleanField($payload['interest'] ?? null, 80, 0, true, true),
        'message' => cleanField($payload['message'] ?? null, 4000, 20, true),
    ];
} catch (InvalidArgumentException) {
    respond(400, ['ok' => false]);
}

$routes = [
    'General Inquiry' => ['to' => [INFO_EMAIL]],
    'AEC Software & Licensing' => ['to' => [INFO_EMAIL], 'cc' => ['vishnu@salahuddinss.com.bh', 'jobin@salahuddinss.com.bh']],
    'Adobe' => ['to' => [INFO_EMAIL]], 'Autodesk' => ['to' => [INFO_EMAIL]],
    'Bentley Systems' => ['to' => [INFO_EMAIL]], 'Lumion' => ['to' => [INFO_EMAIL]],
    'Oracle Primavera' => ['to' => [INFO_EMAIL]], 'SketchUp' => ['to' => [INFO_EMAIL]],
    'IT & Hardware Supply' => ['to' => [INFO_EMAIL], 'cc' => ['fairooz@salahuddinss.com.bh']],
    '3D Laser Scanning' => ['to' => [INFO_EMAIL], 'cc' => ['vishnusk@salahuddinss.com.bh']],
    'Ground Penetrating Radar' => ['to' => [INFO_EMAIL], 'cc' => ['vishnusk@salahuddinss.com.bh']],
    'Cybersecurity & Surveillance' => ['to' => [INFO_EMAIL], 'cc' => ['vishnusk@salahuddinss.com.bh']],
    'Digital Solutions & AI' => ['to' => [INFO_EMAIL], 'cc' => ['jalal@salahuddinss.com.bh', 'malak@salahuddinss.com.bh']],
    'Careers' => ['to' => ['fahad@salahuddinss.com.bh', 'jobin@salahuddinss.com.bh']],
];
if (!validEmail($fields['email']) || !validPhone($fields['phone']) || !in_array($fields['purpose'], ['inquiry', 'quote'], true) || !isset($routes[$fields['interest']])) {
    respond(400, ['ok' => false]);
}

$startedAt = $payload['startedAt'] ?? null;
$completionTime = is_numeric($startedAt) ? (int) round(microtime(true) * 1000) - (int) $startedAt : -1;
if ($completionTime < MIN_COMPLETION_TIME_MS || $completionTime > MAX_FORM_AGE_MS) {
    respond(400, ['ok' => false]);
}
$submissionId = is_string($payload['submissionId'] ?? null) ? $payload['submissionId'] : '';
if (preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i', $submissionId) !== 1) {
    respond(400, ['ok' => false]);
}
$turnstileToken = is_string($payload['turnstileToken'] ?? null) ? $payload['turnstileToken'] : '';
if ($turnstileToken === '' || strlen($turnstileToken) > 2048) {
    respond(400, ['ok' => false, 'code' => 'security_check_failed']);
}

$parentConfigPath = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'contact-config.php';
$protectedConfigPath = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'private' . DIRECTORY_SEPARATOR . 'contact-config.php';
$configPath = is_file($parentConfigPath) ? $parentConfigPath : $protectedConfigPath;
$config = is_file($configPath) ? require $configPath : [];
if (!is_array($config)) {
    $config = [];
}
$turnstileSecret = $config['TURNSTILE_SECRET_KEY'] ?? getenv('TURNSTILE_SECRET_KEY') ?: '';
$resendApiKey = $config['RESEND_API_KEY'] ?? getenv('RESEND_API_KEY') ?: '';
$sender = $config['RESEND_FROM_EMAIL'] ?? getenv('RESEND_FROM_EMAIL') ?: 'SSS Website <website@salahuddinss.com.bh>';
if (!is_string($turnstileSecret) || !is_string($resendApiKey) || !is_string($sender) || $turnstileSecret === '' || $resendApiKey === '' || preg_match('/[\r\n]/', $sender)) {
    respond(503, ['ok' => false]);
}

[$turnstileStatus, $turnstileBody] = postRequest(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    ['Content-Type: application/x-www-form-urlencoded'],
    http_build_query(['secret' => $turnstileSecret, 'response' => $turnstileToken, 'remoteip' => headerValue('CF-Connecting-IP') ?: ($_SERVER['REMOTE_ADDR'] ?? '')]),
    8,
);
$turnstile = json_decode($turnstileBody, true);
$hostname = preg_replace('/:\d+$/', '', $host);
if ($turnstileStatus < 200 || $turnstileStatus >= 300 || !is_array($turnstile) || ($turnstile['success'] ?? false) !== true || ($turnstile['action'] ?? '') !== 'contact' || !hash_equals($hostname, (string) ($turnstile['hostname'] ?? ''))) {
    respond(400, ['ok' => false, 'code' => 'security_check_failed']);
}

$safe = [
    'name' => html($fields['fullName']), 'company' => html($fields['company'] ?: 'Not provided'),
    'email' => html($fields['email']), 'phone' => html($fields['phone'] ?: 'Not provided'),
    'message' => nl2br(html($fields['message'])), 'submitted' => html(gmdate('c')),
];
$emailHtml = '<div style="font-family:Arial,sans-serif;line-height:1.6;color:#0b1220"><table role="presentation" style="border-collapse:collapse;width:100%;max-width:640px">'
    . '<tr><td style="padding:7px 12px 7px 0;font-weight:700;vertical-align:top">Name</td><td style="padding:7px 0">' . $safe['name'] . '</td></tr>'
    . '<tr><td style="padding:7px 12px 7px 0;font-weight:700;vertical-align:top">Company</td><td style="padding:7px 0">' . $safe['company'] . '</td></tr>'
    . '<tr><td style="padding:7px 12px 7px 0;font-weight:700;vertical-align:top">Email</td><td style="padding:7px 0">' . $safe['email'] . '</td></tr>'
    . '<tr><td style="padding:7px 12px 7px 0;font-weight:700;vertical-align:top">Phone</td><td style="padding:7px 0">' . $safe['phone'] . '</td></tr>'
    . '<tr aria-hidden="true"><td colspan="2" style="height:1.6em;line-height:1.6em">&nbsp;</td></tr>'
    . '<tr><td style="padding:7px 12px 7px 0;font-weight:700;vertical-align:top">Message</td><td style="padding:7px 0">' . $safe['message'] . '</td></tr>'
    . '<tr aria-hidden="true"><td colspan="2" style="height:3.2em;line-height:3.2em">&nbsp;</td></tr>'
    . '<tr><td style="padding:7px 12px 7px 0;font-weight:700;vertical-align:top">Submitted</td><td style="padding:7px 0">' . $safe['submitted'] . '</td></tr></table></div>';
$emailText = "Name: {$fields['fullName']}\nCompany: " . ($fields['company'] ?: 'Not provided') . "\nEmail: {$fields['email']}\nPhone: " . ($fields['phone'] ?: 'Not provided') . "\n\nMessage: {$fields['message']}\n\n\nSubmitted: " . gmdate('c');
$route = $routes[$fields['interest']];
$emailPayload = ['from' => $sender, 'to' => $route['to'], 'reply_to' => $fields['email'], 'subject' => ($fields['purpose'] === 'quote' ? 'Website Quote Request' : 'Website Enquiry') . ': ' . $fields['interest'], 'html' => $emailHtml, 'text' => $emailText];
if (isset($route['cc'])) {
    $emailPayload['cc'] = $route['cc'];
}
[$resendStatus] = postRequest('https://api.resend.com/emails', ['Authorization: Bearer ' . $resendApiKey, 'Content-Type: application/json', 'Idempotency-Key: contact/' . $submissionId], json_encode($emailPayload, JSON_UNESCAPED_SLASHES), 10);
if ($resendStatus < 200 || $resendStatus >= 300) {
    error_log('Contact email delivery failed with status ' . $resendStatus . '.');
    respond(502, ['ok' => false]);
}

respond(200, ['ok' => true]);
