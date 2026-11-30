# BACKLOG — ideas & future work (not in current scope)
## After client data arrives
- Get the official logo vector from the client (current mark is traced from a photo).
- Swap any car-brand logo that is low quality / placeholder (see web/src/assets/brands/SOURCES.md).
- Real photography (ask for a 1-hour photo session after opening — huge impact on trust & conversion).
- Fill all TODO_CLIENT (see docs/05-client-data-needed.md).
## Phase 2 features
- Online appointment booking with time slots (needs backend or a booking SaaS that works in Iran).
- SMS confirmation via Iranian SMS gateway (Kavenegar / SMS.ir) when a lead arrives.
- Lead notification to Bale/Eitaa bot (Telegram API often unreachable from Iranian hosts).
- Per-brand landing pages (/brands/chery/ …) for local SEO ("تعمیرگاه تخصصی چری کرج").
- Blog/مجله: maintenance tips for Chinese cars (SEO long-tail).
- Google Business Profile + Neshan/Balad listing (off-site local SEO — tell client).
- Price-estimate / service-interval calculator per model.
- Customer reviews section (only real, verified ones).
- English version (low priority).
## DevOps
- GitHub Actions: build + FTP/SFTP deploy on push to main.
- Uptime monitor + form-delivery test.

## Future vision — dynamic site (only if client wants it; NOT in current scope)
Phase 2 (light): booking-request form with preferred date/time + SMS confirmation (Iranian gateway); leads list page protected by password.
Phase 3 (system): admin panel + customer accounts (OTP login by mobile), time-slot booking, vehicle record per plate (service history, next oil-change reminder SMS), editable content (services/brands/FAQ) from the panel.
What stays: all pages, components, design system, URLs/SEO.
What changes: `src/data/*.ts` → read from a DB/API; `api/contact.php` → real backend endpoint; Astro static → hybrid (server routes) or a separate backend (Laravel/PHP fits Iranian hosts; Node needs a VPS).
Lovable (Claude plugin) evaluated 2026-11-30: not used for v1 (React SPA, Lovable hosting/credits, Iran access). Could be reconsidered only for a quick admin-panel prototype.

## Added in Stage 01
- Logo SVGs are an approximate hand-traced placeholder (see `web/src/assets/brand/logo-reference.png`); replace with client vector. `logo-full.svg` uses system-font text (only `Logo.astro` uses live brand font).
- `web/scripts/sample-colors.mjs` is a one-off; can be deleted later.
- Add `web/public/og-default.png`, `robots.txt`, `site.webmanifest` (later stages).

## Added in Stage 02
- Credits line for CC BY-SA car photos (author list in assets-source/cars/SOURCES.md) — footer or /brands/.
- Find/ask client for: JAC J7 photo, Fownix FX photo, Fownix logo, higher-res Exeed logo (current 538px).
- Some car photos show license plates / busy backgrounds → replace with clean studio shots when available.
- og-default.png is Latin-only (system fonts); regenerate with Persian text + Estedad in Stage 06.
- `npx astro check` not installed (needs @astrojs/check + typescript) — consider adding in Stage 06.
- ContactForm component → Stage 05.

## Added in Stage 03b
- Retry car background removal (needs permission to install @imgly/background-removal-node), then hero cutout + uniform floor shadow.
- Official Fownix logo and a better Exeed/BAIC/JAC emblem set if the client has files.
- Replace generated-scene ImageSlots (G1 to G8) when images exist.
- Plate cover uses an affine approximation; re-check if photos are swapped.

## Added in Stage 03c
- Official press car images and official Fownix logo (see D31, D32).
- Hero reflection loads the car image a second time (lazy); could be replaced by a pre-baked reflection if bytes matter.
- Credit line for CC BY-SA car photos still pending (see Stage 02 item).

- [Stage 05] Contact form must pre-select the service from ?service=<slug> (services page links already pass it). Verify after the form exists.
- [Stage 04] Equipment pages show ImageSlot until scene images G2-G5 are generated; brands page models list is one model per brand (full list is a Todo note).

- [Stage 06] Remove unused Readex Pro font files from public/fonts (only Estedad is used). Home LCP 2.8s is the hero image: revisit when scene G1 exists.
