<?php
/**
 * contact.php
 * Robert Emanuel's Portfolio — PHP Contact Form Backend
 *
 * HOW TO USE:
 *  1. Upload both index.html and contact.php to the same folder on your server.
 *  2. Install PHPMailer via Composer:  composer require phpmailer/phpmailer
 *     OR use the manual include method shown in the fallback below.
 *  3. Update the $config section with your real email and SMTP credentials.
 *  4. The form submits here via jQuery AJAX and expects a JSON response.
 *
 * TESTED ON: PHP 8.x, Apache/Nginx, cPanel hosting (common in Tanzania).
 */

// ── Security: Only accept POST requests ──────────────────────────────────────
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed.']);
    exit;
}

// ── Response header ───────────────────────────────────────────────────────────
header('Content-Type: application/json');

// ── Configuration — UPDATE THESE ─────────────────────────────────────────────
$config = [
    // The email where you want to RECEIVE messages
    'to_email'      => 'robert.emanuel@cyberport.com',
    'to_name'       => 'Robert Emanuel',

    // SMTP settings (use Gmail, Mailgun, or your hosting SMTP)
    // For Gmail: enable "App Passwords" in your Google Account security settings
    'smtp_host'     => 'smtp.gmail.com',
    'smtp_port'     => 587,                         // 587 for TLS, 465 for SSL
    'smtp_secure'   => 'tls',                       // 'tls' or 'ssl'
    'smtp_user'     => 'your_gmail@gmail.com',      // ← your Gmail
    'smtp_pass'     => 'your_app_password_here',    // ← Gmail App Password (16 chars)

    // From address shown in your inbox
    'from_email'    => 'noreply@yourdomain.com',
    'from_name'     => 'Portfolio Contact Form',
];
// ─────────────────────────────────────────────────────────────────────────────


// ── Helper: sanitize input ────────────────────────────────────────────────────
function clean(string $input): string {
    return htmlspecialchars(strip_tags(trim($input)), ENT_QUOTES, 'UTF-8');
}

// ── Helper: send JSON response and exit ──────────────────────────────────────
function respond(bool $success, string $messageOrError = ''): void {
    if ($success) {
        echo json_encode(['success' => true, 'message' => $messageOrError]);
    } else {
        echo json_encode(['success' => false, 'error' => $messageOrError]);
    }
    exit;
}


// ── 1. Collect & sanitize POST data ──────────────────────────────────────────
$name    = clean($_POST['name']    ?? '');
$email   = clean($_POST['email']   ?? '');
$subject = clean($_POST['subject'] ?? '');
$message = clean($_POST['message'] ?? '');


// ── 2. Server-side validation ─────────────────────────────────────────────────
$errors = [];

if (empty($name)) {
    $errors[] = 'Name is required.';
}

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'A valid email address is required.';
}

if (empty($subject)) {
    $errors[] = 'Subject is required.';
}

if (strlen($message) < 10) {
    $errors[] = 'Message must be at least 10 characters.';
}

if (!empty($errors)) {
    respond(false, implode(' ', $errors));
}


// ── 3. Honeypot anti-spam check ──────────────────────────────────────────────
// Add <input type="text" name="website" style="display:none"> to your form.
// Real humans leave it empty; bots fill it in.
if (!empty($_POST['website'])) {
    respond(false, 'Spam detected.');
}


// ── 4. Rate limiting (simple file-based, no database needed) ─────────────────
$rateFile  = sys_get_temp_dir() . '/portfolio_rate_' . md5($_SERVER['REMOTE_ADDR']);
$rateLimit = 3;     // max submissions
$ratePeriod = 3600; // per 1 hour (seconds)

$submissions = [];
if (file_exists($rateFile)) {
    $submissions = json_decode(file_get_contents($rateFile), true) ?? [];
    // Remove entries older than $ratePeriod
    $submissions = array_filter($submissions, fn($t) => (time() - $t) < $ratePeriod);
}

if (count($submissions) >= $rateLimit) {
    respond(false, 'Too many messages. Please wait an hour before trying again.');
}

// Record this submission
$submissions[] = time();
file_put_contents($rateFile, json_encode(array_values($submissions)));


// ── 5. Build the email body ───────────────────────────────────────────────────
$emailBody = "
<!DOCTYPE html>
<html>
<head>
  <meta charset='UTF-8'>
  <style>
    body { font-family: Arial, sans-serif; background:#0f172a; color:#e2e8f0; padding:0; margin:0; }
    .wrap { max-width:600px; margin:0 auto; background:#1e293b; border-radius:16px; overflow:hidden; }
    .header { background:linear-gradient(135deg,#3b82f6,#2563eb); padding:24px 32px; }
    .header h2 { color:#fff; margin:0; font-size:1.2rem; }
    .body { padding:32px; }
    .row { margin-bottom:18px; }
    .label { color:#60a5fa; font-size:0.8rem; font-weight:700; text-transform:uppercase; letter-spacing:1px; margin-bottom:4px; }
    .value { color:#e2e8f0; font-size:0.95rem; }
    .msg-box { background:#0f172a; border-radius:12px; padding:16px; border-left:4px solid #60a5fa; }
    .footer { padding:16px 32px; border-top:1px solid #334155; color:#64748b; font-size:0.75rem; }
  </style>
</head>
<body>
<div class='wrap'>
  <div class='header'><h2>📩 New Portfolio Message</h2></div>
  <div class='body'>
    <div class='row'>
      <div class='label'>From</div>
      <div class='value'>{$name} &lt;{$email}&gt;</div>
    </div>
    <div class='row'>
      <div class='label'>Subject</div>
      <div class='value'>{$subject}</div>
    </div>
    <div class='row'>
      <div class='label'>Message</div>
      <div class='msg-box'>" . nl2br($message) . "</div>
    </div>
  </div>
  <div class='footer'>
    Sent from Robert Emanuel's Portfolio &bull; " . date('Y-m-d H:i:s') . " &bull; IP: {$_SERVER['REMOTE_ADDR']}
  </div>
</div>
</body>
</html>
";


// ── 6. Send the email ─────────────────────────────────────────────────────────

/**
 * METHOD A: PHPMailer (recommended — handles SMTP properly)
 * Uncomment this block and comment out Method B below.
 *
 * Install: composer require phpmailer/phpmailer
 * Then upload the generated vendor/ folder to your server.
 */

/*
require 'vendor/autoload.php';
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

try {
    $mail = new PHPMailer(true);

    // Server settings
    $mail->isSMTP();
    $mail->Host       = $config['smtp_host'];
    $mail->SMTPAuth   = true;
    $mail->Username   = $config['smtp_user'];
    $mail->Password   = $config['smtp_pass'];
    $mail->SMTPSecure = $config['smtp_secure'];
    $mail->Port       = $config['smtp_port'];

    // Recipients
    $mail->setFrom($config['from_email'], $config['from_name']);
    $mail->addAddress($config['to_email'], $config['to_name']);
    $mail->addReplyTo($email, $name);  // so you can reply directly

    // Content
    $mail->isHTML(true);
    $mail->Subject = "Portfolio Contact: {$subject}";
    $mail->Body    = $emailBody;
    $mail->AltBody = "From: {$name} ({$email})\nSubject: {$subject}\n\nMessage:\n{$message}";

    $mail->send();
    respond(true, 'Message sent successfully!');

} catch (Exception $e) {
    respond(false, 'Mailer error: ' . $mail->ErrorInfo);
}
*/


/**
 * METHOD B: PHP mail() fallback
 * Works on most shared hosting (e.g. Hostinger, InfinityFree, cpanel hosts in TZ).
 * Less reliable for Gmail delivery. Use Method A for production.
 */

$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
$headers .= "From: {$config['from_name']} <{$config['from_email']}>\r\n";
$headers .= "Reply-To: {$name} <{$email}>\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";

$sent = mail(
    $config['to_email'],
    "Portfolio Contact: {$subject}",
    $emailBody,
    $headers
);

if ($sent) {
    respond(true, 'Message sent successfully!');
} else {
    respond(false, 'Failed to send message. Please contact me via WhatsApp.');
}