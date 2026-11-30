# 04 — Architecture & Decisions

## Why Astro (static) — ADR-001
- Output is plain HTML/CSS → uploads to any cheap Iranian shared host (cPanel) or any static host; zero server cost/maintenance.
- Best-in-class performance + SEO for content sites; zero JS by default.
- Lower token/money cost than Next.js (no server, fewer moving parts). Rejected: Next.js (server/runtime overkill), WordPress (not "full custom", slower, security upkeep).

## Project structure (`web/`)
```
web/
├─ astro.config.mjs        # site from SITE_URL, sitemap, tailwind vite plugin, trailingSlash:'always'
├─ package.json            # scripts: dev, build, preview, todo, release
├─ public/
│  ├─ fonts/               # self-hosted woff2 + LICENSE files
│  ├─ api/contact.php      # form handler (+ config.example.php; config.php git-ignored)
│  ├─ robots.txt  site.webmanifest  favicon.svg  og-default.png
├─ scripts/
│  ├─ list-todos.mjs       # npm run todo → prints all TODO_CLIENT
│  └─ release.mjs          # npm run release → build + zip dist → ../release/alborz-khodro-<date>.zip
├─ src/
│  ├─ assets/brand/        # Alborz Khodro logo SVGs, cropped reference png
│  ├─ assets/brands/       # official car-brand logos (<slug>.svg) + SOURCES.md
│  ├─ components/          # see design system list; icons/ subfolder
│  ├─ data/                # site.ts (NAP, hours, socials, openingSoon), nav.ts, services.ts,
│  │                       # equipment.ts, brands.ts, faq.ts, lorem.ts  ← ALL editable content here
│  ├─ layouts/BaseLayout.astro  PageLayout.astro (breadcrumbs+hero-lite)
│  ├─ lib/                 # faNum.ts, schema.ts (JSON-LD builders), seo.ts
│  ├─ pages/               # routes from 02-spec §1 ; pages/dev/ (dev-only)
│  └─ styles/global.css    # tailwind import + @theme tokens + base RTL styles
```
## Content model (TypeScript, `src/data/`)
```ts
type Todo<T> = T | 'TODO_CLIENT';
site = { name, nameEn, tagline, phone: Todo<string>, mobile, whatsapp, address, geo, mapUrl, hours: Todo<Hours[]>, email, socials, openingSoon: boolean, foundedYear: Todo<number> }
services: { slug, title, short, icon, body? }[]
equipment: { slug, title, titleEn, short, problem, howItWorks, benefits: string[], steps: string[], faq: {q,a}[], featured: boolean, seo: {title, description} }[]
brands: { slug, nameFa, nameEn, logo: ImageMetadata /* src/assets/brands/<slug>.svg */, logoScale?: number, models: { nameFa, nameEn }[] }[]
faq: { group, items: {q, a}[] }[]
```
## Environments
- Local: `cd web && npm run dev` → http://localhost:4321
- Preview prod build: `npm run build && npm run preview`
- PHP form test locally (optional, if PHP installed): `php -S localhost:8080 -t dist` after build.
- Env: `web/.env` → `SITE_URL=` (git-ignored; `.env.example` committed).

## Deploy (later — see BACKLOG)
Phase A (now): `npm run release` → zip → upload `dist/*` to `public_html`, create `api/config.php` on server.
Phase B: GitHub Actions on push to `main`: build → FTP/SFTP deploy (secrets: FTP_HOST/USER/PASS).

## Git
Remote: `https://github.com/sajjadjavazi/alborz-khodro.git` (private, created empty). Branch: `main`.
`.gitignore`: node_modules, web/dist, web/.astro, .env, web/public/api/config.php, release/, private-data/, *.log.
