# 02 — Functional Spec (SDD)
Requirement IDs are referenced by stage prompts and acceptance checks.

## 1. Sitemap (10 templates)
| ID | Route | Title (fa) | Purpose |
|---|---|---|---|
| P1 | `/` | صفحه اصلی | Brand + trust + all key offers + CTA |
| P2 | `/services/` | خدمات | Grid of services, each with short text + CTA |
| P3 | `/equipment/` | تجهیزات تخصصی | Hub of 4 machines |
| P4 | `/equipment/[slug]/` | (per machine) | Detail: what / why / benefits / process / FAQ mini / CTA. Slugs: `road-simulator`, `engine-desludge`, `catalyst-cleaner`, `radiator-cleaner` |
| P5 | `/brands/` | برندهای تحت پوشش | Brand cards (official logo + name) + models |
| P6 | `/about/` | درباره ما | Story, values, standards, stats (placeholders) |
| P7 | `/faq/` | سوالات متداول | Grouped accordion (`<details>`) + FAQPage schema |
| P8 | `/contact/` | تماس و درخواست مشاوره | Contact info, hours, map link, **form** |
| P9 | `/404` | صفحه پیدا نشد | Friendly 404 with links |
| P10 | `/privacy/` | حریم خصوصی | Short static text (needed for the form) |
Trailing slash: always. URLs are English slugs (SEO-safe, shareable); page content Persian.

## 2. Global elements
- G1 **Header**: logo (links home), desktop nav, phone button. Mobile: logo + hamburger → full-screen menu (focus-trapped, Esc closes, body scroll locked).
- G2 **Sticky mobile CTA bar** (≤ 768px, bottom, safe-area aware): «تماس» (tel:) + «درخواست مشاوره» (→ /contact/#form). Hidden on /contact/.
- G3 **Footer**: logo+tagline, quick links, services links, contact (phone/address/hours), socials, copyright with Persian year, small credit line (optional, see DECISIONS).
- G4 **Breadcrumbs** on all inner pages (+ BreadcrumbList schema).
- G5 **Placeholder system**: component `<Todo>` renders client-missing data with a dashed outline + «به‌زودی» label in dev AND prod (so the client sees gaps). Image slots use `<ImageSlot label="عکس سالن تعمیرگاه" ratio="16/9">` (styled gradient + icon, no network image).
- G6 **Opening-soon banner** (dismissible, top): «به‌زودی افتتاح می‌شویم» — controlled by `site.ts → openingSoon: true`.

## 3. Home page (P1) sections in order
1. **Hero**: H1 «تعمیرگاه تخصصی خودروهای چینی», sub «البرز خودرو — مجهز به پیشرفته‌ترین تجهیزات عیب‌یابی و سرویس»، two CTAs (مشاوره / تماس)، visual = brand diagonal red stripes + ImageSlot. Badges: «تجهیزات مدرن» «قطعات اورجینال» «متخصص خودروهای چینی».
2. **Brand strip**: horizontally scrolling (CSS-only marquee, respects `prefers-reduced-motion`) **official logos** of all brands (uniform height, monochrome white on navy; original colors on hover/focus) → link /brands/.
3. **Featured equipment** (the differentiator): 4 cards, road simulator emphasized as a large card; each → detail page.
4. **Services bento grid**: 6–7 services with inline SVG icons → /services/.
5. **Why us**: 4 points (تخصص خودروی چینی، تجهیزات روز، قطعات اورجینال، شفافیت هزینه — «دیگه هزینه اضافی نمی‌کنی»).
6. **Process**: 4 steps (پذیرش → عیب‌یابی دقیق → تأیید هزینه با شما → تحویل و ضمانت).
7. **Stats**: 4 counters — all `TODO_CLIENT` placeholders.
8. **FAQ teaser**: 4 questions + link to /faq/.
9. **CTA band**: «همین حالا مشاوره رایگان بگیرید» + form link + phone.

## 4. Content rules
- Known content: use real text from `docs/01-brand-data.md`. Unknown: Persian lorem ipsum from `web/src/data/lorem.ts`, visibly wrapped in `<Todo>` where it is factual data (phones, hours, specs). Marketing prose may be well-written draft copy (not lorem) when it only restates known facts.
- Never invent facts: no fake years, numbers, reviews, certificates, prices, testimonials.
- Car brands ALWAYS shown with their **official logo** (required by Sajjad) + name. Logos live in `web/src/assets/brands/`.

## 5. Form (P8) — F1..F8
- F1 Fields: نام و نام خانوادگی* · شماره موبایل* (Iranian mobile `^(\+98|0098|0)?9\d{9}$`, accepts Persian/Arabic digits → normalize) · برند خودرو (select from brands.ts + «سایر») · مدل/سال (text) · نوع درخواست (select: مشاوره، رزرو نوبت، استعلام خدمات، سایر) · توضیحات (textarea, ≤ 1000) · checkbox پذیرش حریم خصوصی*.
- F2 Progressive enhancement: plain `<form method="post" action="/api/contact.php">` works without JS; JS adds inline validation + fetch submit + success/error states.
- F3 Anti-spam: honeypot field + minimum fill time (3s) + server-side rate limit (per IP, 5/hour, file-based).
- F4 `contact.php`: validates again server-side, sends email (PHP `mail()`, UTF-8 headers) to `CONTACT_TO` from `api/config.php` (git-ignored; `config.example.php` committed), appends a row to `../private-data/leads.csv` (outside webroot when possible), returns JSON `{ok, message}`; on non-JS POST redirects to `/contact/?sent=1`.
- F5 In `astro dev` (no PHP), JS detects `import.meta.env.DEV` and fakes success after 800ms.
- F6 Success message: «درخواست شما ثبت شد. کارشناسان ما به‌زودی با شما تماس می‌گیرند.»
- F7 Accessible: labels, `aria-invalid`, `aria-describedby` errors, focus first invalid field, `inputmode="tel"`, `autocomplete` attrs.
- F8 No personal data in URLs or logs beyond leads.csv.

## 6. SEO (S1..S9)
- S1 Per-page `<title>` (≤ 60ch) «… | البرز خودرو» and meta description (≤ 155ch), from page frontmatter/props.
- S2 `<html lang="fa" dir="rtl">`, canonical from `SITE_URL` env (placeholder `https://alborzkhodro.example`), `og:*` + `twitter:card`, OG image 1200×630 (generated static PNG with logo on navy).
- S3 JSON-LD: `AutoRepair` (name, alternateName ALBORZ AUTO, address/geo/phone/openingHours from site.ts — omit fields still TODO), `WebSite`, `BreadcrumbList`, `FAQPage` on /faq/ and equipment pages, `Service` items on /services/.
- S4 `@astrojs/sitemap` → `sitemap-index.xml`; `robots.txt` referencing it. Exclude /404 and dev pages.
- S5 One H1 per page, logical heading order, descriptive Persian link text.
- S6 Images: Astro `<Image>`/`<Picture>` (AVIF/WebP), width/height set, lazy except LCP.
- S7 Favicons + `site.webmanifest` + `theme-color` = navy.
- S8 Target keywords (fa): تعمیرگاه خودرو چینی کرج، تعمیرگاه تخصصی چری، تعمیر جیلی مونجارو، تعمیرگاه هاوال H6، کاتالیزشور، شستشوی رسوب موتور، شبیه ساز جاده خودرو، البرز خودرو.
- S9 Dev-only pages (`/dev/*`) must not be built in production (`noindex` + excluded).

## 7. Non-functional
- N1 Mobile-first: design at 360px first; breakpoints sm 640 / md 768 / lg 1024 / xl 1280. Touch targets ≥ 44px.
- N2 Performance: fonts self-hosted woff2 subset, `font-display: swap`, preload only the primary weight; no layout shift (CLS < 0.05).
- N3 A11y: WCAG 2.1 AA contrast (red on navy must be checked — use red for accents/large text only, or a lighter red token), visible focus ring, skip-link, `prefers-reduced-motion`.
- N4 Browser support: last 2 versions of Chrome/Safari/Firefox/Edge + Samsung Internet.
- N5 Build output fully static (`web/dist`) + `api/` PHP. Hostable on any shared host.
