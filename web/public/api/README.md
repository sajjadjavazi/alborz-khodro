# Contact form backend (PHP)

`contact.php` receives the consultation form on any cPanel / shared PHP host (PHP 7.4+, no Composer, no database).

## Setup on cPanel
1. Upload the whole `dist/` folder contents to `public_html/` (the `api/` folder comes with it).
2. In `public_html/api/`, copy `config.example.php` to `config.php` and edit:
   - `SITE_URL`: the real site address, e.g. `https://example.ir` (no trailing slash). Requests from other hosts are rejected.
   - `CONTACT_TO`: the email that receives requests.
   - `MAIL_FROM`: an address on your own domain.
   - `PRIVATE_DIR` (recommended): a folder outside `public_html`, e.g. `/home/USER/private-data`. Create it in File Manager. It holds `leads.csv` (every request, opens in Excel) and small rate limit files.
3. Make sure `private-data` is not reachable from the web. If you cannot use a folder outside `public_html`, add a `.htaccess` with `Require all denied` inside it.
4. Test: open `/contact/`, submit the form, check the email and `leads.csv`.

## What it does
- Validates again on the server (name, Iranian mobile, consent). Persian/Arabic digits are accepted.
- Anti-spam: hidden honeypot field, 3 second minimum fill time, 5 requests per hour per IP.
- Checks the Origin/Referer host against `SITE_URL`.
- Saves the lead to `leads.csv`, then emails it as plain Persian text. If email fails but the CSV works, the visitor still sees success.
- With JavaScript: returns JSON `{ok, message}`. Without JavaScript: redirects to `/contact/?sent=1`.

## Notes
- If mail does not arrive, check the spam folder and that `MAIL_FROM` belongs to your domain; ask the host about `mail()`.
- Personal data is only stored in `leads.csv` and the email. Nothing goes in URLs or logs.
- In `npm run dev` there is no PHP: the form shows a mocked success.
