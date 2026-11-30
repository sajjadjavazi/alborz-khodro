# DEPLOY: البرز خودرو

The site is static files (`dist/`) plus one PHP file (`dist/api/contact.php`). Any cPanel / shared PHP 7.4+ host works.

## 1. Build with the real domain (before packing)
The domain is baked into canonical links, the sitemap and social tags at build time.

```powershell
cd web
$env:SITE_URL = "https://YOUR-DOMAIN.ir"
npm ci
npm run release
```

`npm run release` builds, audits (SEO, JSON-LD, content checks) and creates `../release/alborz-khodro-YYYYMMDD.zip`.


## 2. Upload
1. In cPanel File Manager open `public_html/` and upload the zip, then Extract.
2. Move the CONTENTS of the extracted `dist/` folder into `public_html/` (so `index.html` is directly inside it, next to `api/`).
3. Delete the zip.

## 3. Configure the form
1. In `public_html/api/` copy `config.example.php` to `config.php`.
2. Edit `config.php`: `SITE_URL` (the real domain, no trailing slash), `CONTACT_TO`, `MAIL_FROM` (an address on your domain), and `PRIVATE_DIR` (a folder OUTSIDE `public_html`, e.g. `/home/USER/private-data`, create it first).
3. Submit a test request on `/contact/`. Check the email and `private-data/leads.csv`.
Details: `api/README.md`.

## 4. Before going public (checklist)
- Fill the client data (phone, address, hours, map coordinates, social links) in `web/src/data/site.ts`, rebuild, re-upload. See `docs/05-client-data-needed.md`.
- Remove every visible «به‌زودی» marker: `npm run todo` lists what is still missing.
- Enable HTTPS and force it (cPanel: Domains, Force HTTPS Redirect).
- Submit `https://YOUR-DOMAIN.ir/sitemap-index.xml` in Google Search Console.
- Set `openingSoon` to `false` in `site.ts` when the opening banner should go away.
