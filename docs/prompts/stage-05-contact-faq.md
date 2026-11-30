# Stage 05 — Contact + form + PHP, FAQ, Privacy, 404
Read: CLAUDE.md, HANDOFF.md, docs/02-spec.md §5 (F1–F8) and P7–P10.

## Tasks
1. `/contact/`: contact cards (phone tel:, mobile, WhatsApp link, address, hours — Todo where missing), "مسیریابی" buttons (Neshan / Balad / Google Maps links from `site.mapUrl` — no embedded map iframe, keeps page fast), then `<ContactForm id="form">`.
2. `ContactForm.astro` + `src/scripts/contact-form.ts` implementing F1–F3, F5–F7. Digit normalization (Persian/Arabic → Latin) before validation. Pre-select service/brand from query string.
3. `public/api/contact.php` + `config.example.php` implementing F3–F4, F8 (PHP 7.4+ compatible, no Composer). JSON responses UTF-8. CSRF-light: check Origin/Referer against SITE_URL host. Sanitize everything; email body plain text Persian.
4. `/faq/`: grouped `<details>` from faq.ts, FAQPage schema, search-free.
5. `/privacy/`: short clear text on what the form collects and why (draft; Todo for legal entity name).
6. `/404`: friendly message, links to home/services/contact.
7. README in `web/public/api/README.md`: how to configure on cPanel.

## Acceptance
- Without JS: form posts and (on PHP server) redirects with success. With JS: inline errors in Persian, success state. In dev: mocked success.
- If PHP is installed locally, test via `php -S localhost:8080 -t dist` and record result; otherwise note "PHP untested locally" in HANDOFF.
- Build passes, commit + push, HANDOFF updated.
