<?php
// Alborz Khodro: consultation form endpoint (PHP 7.4+, no Composer). See README.md in this folder.
declare(strict_types=1);

$config = __DIR__ . '/config.php';
if (!is_file($config)) { $config = __DIR__ . '/config.example.php'; }
require $config;

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

$wantsJson = stripos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;

function respond(bool $ok, string $message, int $status, bool $wantsJson, string $redirect): void {
    http_response_code($wantsJson ? $status : ($ok ? 303 : $status));
    if (!$wantsJson) {
        if ($ok) { header('Location: ' . $redirect); exit; }
        header('Content-Type: text/html; charset=utf-8');
        echo '<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><title>خطا</title><p>' . htmlspecialchars($message, ENT_QUOTES, 'UTF-8') . '</p><p><a href="' . htmlspecialchars($redirect, ENT_QUOTES, 'UTF-8') . '">بازگشت به فرم</a></p></html>';
        exit;
    }
    echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

$siteBase = rtrim(SITE_URL, '/');
$okUrl = $siteBase . '/contact/?sent=1';
$backUrl = $siteBase . '/contact/#form';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { respond(false, 'روش درخواست نامعتبر است.', 405, $wantsJson, $backUrl); }

// CSRF-light: Origin or Referer must be this site (skipped only when neither header is sent, e.g. privacy tools)
$siteHost = parse_url(SITE_URL, PHP_URL_HOST);
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== $siteHost) { respond(false, 'درخواست نامعتبر است.', 403, $wantsJson, $backUrl); }

function clean(string $key, int $max): string {
    $v = isset($_POST[$key]) && is_string($_POST[$key]) ? $_POST[$key] : '';
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v) ?? '';
    $v = trim($v);
    return mb_substr($v, 0, $max, 'UTF-8');
}
function latinDigits(string $s): string {
    return strtr($s, ['۰'=>'0','۱'=>'1','۲'=>'2','۳'=>'3','۴'=>'4','۵'=>'5','۶'=>'6','۷'=>'7','۸'=>'8','۹'=>'9','٠'=>'0','١'=>'1','٢'=>'2','٣'=>'3','٤'=>'4','٥'=>'5','٦'=>'6','٧'=>'7','٨'=>'8','٩'=>'9']);
}

// Anti-spam 1: honeypot. Bots get a fake success so they do not retry.
if (clean('website', 100) !== '') { respond(true, 'درخواست شما ثبت شد.', 200, $wantsJson, $okUrl); }

// Anti-spam 2: minimum fill time (3s) when the page stamped the form (JS pages)
$t = clean('t', 20);
if ($t !== '' && ctype_digit($t)) {
    $elapsed = (int) (microtime(true) * 1000) - (int) $t;
    if ($elapsed < 3000 && $elapsed > -60000) { respond(false, 'لطفاً چند ثانیه صبر کنید و دوباره ارسال کنید.', 429, $wantsJson, $backUrl); }
}

// Anti-spam 3: file-based rate limit per IP (5 per hour); only hashes are stored
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$dir = defined('PRIVATE_DIR') ? PRIVATE_DIR : (dirname(__DIR__, 2) . '/private-data');
if (!is_dir($dir)) { @mkdir($dir, 0750, true); }
$rateFile = $dir . '/rate-' . hash('sha256', $ip . '|' . SITE_URL) . '.json';
$now = time(); $hits = [];
if (is_file($rateFile)) { $hits = json_decode((string) @file_get_contents($rateFile), true) ?: []; }
$hits = array_values(array_filter($hits, function ($h) use ($now) { return is_int($h) && $h > $now - 3600; }));
if (count($hits) >= 5) { respond(false, 'تعداد درخواست‌ها زیاد است. لطفاً بعداً تلاش کنید یا تماس بگیرید.', 429, $wantsJson, $backUrl); }

// Validate
$name = clean('name', 80);
$phone = preg_replace('/[\s-]/', '', latinDigits(clean('phone', 20))) ?? '';
$brand = clean('brand', 40);
$model = clean('model', 80);
$type = clean('type', 40);
$service = clean('service', 40);
$message = clean('message', 1000);
$consent = clean('consent', 5);

$errors = [];
if (mb_strlen($name, 'UTF-8') < 2) { $errors[] = 'نام را وارد کنید.'; }
if (!preg_match('/^(\+98|0098|0)?9\d{9}$/', $phone)) { $errors[] = 'شمارهٔ موبایل معتبر نیست.'; }
if ($consent !== '1') { $errors[] = 'پذیرش حریم خصوصی لازم است.'; }
if ($errors) { respond(false, implode(' ', $errors), 422, $wantsJson, $backUrl); }

$hits[] = $now;
@file_put_contents($rateFile, json_encode($hits), LOCK_EX);

// Leads file (CSV, outside the web root when possible). Cells starting with = + - @ are neutralised (formula injection).
$cell = function (string $s): string {
    $s = str_replace(["\r", "\n"], ' ', $s);
    if ($s !== '' && strpos('=+-@', $s[0]) !== false) { $s = "'" . $s; }
    return $s;
};
$csv = $dir . '/leads.csv';
$isNew = !is_file($csv);
$fh = @fopen($csv, 'ab');
if ($fh) {
    if (flock($fh, LOCK_EX)) {
        if ($isNew) { fwrite($fh, "\xEF\xBB\xBF"); fputcsv($fh, ['date', 'name', 'phone', 'brand', 'model', 'type', 'service', 'message']); }
        fputcsv($fh, [date('Y-m-d H:i:s'), $cell($name), $cell($phone), $cell($brand), $cell($model), $cell($type), $cell($service), $cell($message)]);
        flock($fh, LOCK_UN);
    }
    fclose($fh);
}

// Email (plain text, Persian, UTF-8)
$body = "درخواست جدید از وب‌سایت البرز خودرو\n\n"
    . "نام: $name\nموبایل: $phone\nبرند: $brand\nمدل و سال: $model\nنوع درخواست: $type\nخدمت: $service\n\nتوضیحات:\n$message\n";
$subject = '=?UTF-8?B?' . base64_encode('درخواست مشاوره جدید: ' . $name) . '?=';
$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: ' . MAIL_FROM,
];
$sent = @mail(CONTACT_TO, $subject, $body, implode("\r\n", $headers));

// The lead is saved in the CSV even if mail() fails; only report failure when neither worked.
if (!$sent && !$fh) { respond(false, 'ثبت درخواست انجام نشد. لطفاً تماس بگیرید.', 500, $wantsJson, $backUrl); }
respond(true, 'درخواست شما ثبت شد. کارشناسان ما به‌زودی با شما تماس می‌گیرند.', 200, $wantsJson, $okUrl);
