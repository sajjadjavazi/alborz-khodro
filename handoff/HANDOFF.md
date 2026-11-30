# HANDOFF — current state (update at the end of EVERY session)

## Status
- Current stage: **Stage 06 DONE** (release v0.1.0-preview; next: client data, scenes G1-G8, real domain)
- Last updated: 2026-11-30 by Claude Code, Stage 03c completed.
- Repo: https://github.com/sajjadjavazi/alborz-khodro (private; first push done in Stage 01).
- Local URL: http://localhost:4321 (`cd web && npm run dev`); specimen at /dev/fonts/

## Done
- [x] Billboard photos analysed → docs/01-brand-data.md
- [x] SDD spec, design system, architecture, client-data list, stage prompts 01–06
- [x] GitHub repo created
- [x] Stage 01: git, Astro 7 + Tailwind 4 scaffold, tokens, fonts, placeholder logo, specimen, helpers, temp index
  - Sampled colors (photo_3): navy `#0C0F42` (near logo) / `#1C0E3C`; red `#E00013`. Tokens kept (`#1F1D5E`, `#E3121E`) — see D10.
  - Font verdict: Readex Pro Persian glyphs + digits OK; Estedad OK too. **Chosen: Estedad** as `--font-brand` (D11); Sajjad can override.
  - Logo is an approximate placeholder (BACKLOG).
- [x] Stage 02: data files, layouts, 25 components, stub pages for all routes, `/dev/components/` showcase, brand logos (7/8) + car photos (6/8), lib/seo+schema+contact. Build passes (15 pages, no /dev/). Verified: mobile menu (open/Esc/trap/scroll-lock), phone in `site.ts` propagates to header/menu/sticky/CtaBand/schema.
- [x] Stage 03: home page, 9 sections + models carousel (components/home/). Lighthouse mobile (preview build): **Perf 98, A11y 100, BP 100, SEO 100**; LCP 1.9s, CLS 0. Checked at 375px: no horizontal scroll; footer/banner tap targets raised to 44px.
  - **Placeholders to review**: hero image (G1 missing → ImageSlot), equipment images (G2–G5 → ImageSlot), JAC J7 + Fownix FX photos, Fownix logo (text tile), all 4 stats (Todo), phone/address/hours (Todo in footer; CTA hides phone until set), «برای اولین بار در استان البرز» claim on desilting machine (unconfirmed), «اتو سرویس مجهز · کرج» hero eyebrow, WhyUs copy (generic, from brand data), FAQ teaser answers.
  
- [x] Stage 03b review fixes (blocks A to I). What changed: traced logo, white English brand logos, uniform car photos with dealer plates, glass design v2, lean home, Embla carousels, new menu sheet, dash-free copy (+ lint), location Fardis. Lighthouse mobile: Perf 94, A11y 100, BP 100, SEO 100.
  - **Menu bug root cause**: fixed-position panel inside a header with backdrop-filter was clipped to the header height (see D27). Verified in the production build at 375px: opens, Esc, backdrop, link tap and swipe-to-close all work.
  - **Needs AI enhancement** (backgrounds are the originals; background removal was blocked, D28): dongfeng-aeolus-ax7 (van and blue car beside), exeed-txl (bank storefront), chery-tiggo-8-pro (garage, painted floor text), jac-j7 (van behind), haval-h6 (night, low light), fownix-fx (parking lot). Best ones: geely-monjaro, baic-x55.
  - Logos: Fownix is a text wordmark (official file missing); JAC emblem is stacked (tall) because that is its lockup.
  - Hero uses the Monjaro photo (radial mask) until scene G1 exists.
- [x] Stage 03c stability and polish. Lighthouse mobile (preview): Perf 96, A11y 100, BP 100, SEO 100. Screenshots for the advisor: `qa/screenshots/03c/` (00-baseline, 01-glass-header, 05-logos, 06-hero-cars, 99-final; git-ignored). Re-run: `npm run build && npm run preview -- --port 4322` then `node scripts/shots.mjs <name>` in web/.
  - **Root causes found**: see D30 (too many backdrop-filter layers + blend/blur/reveal cost; card glow shadows bleeding; logo SVG intrinsic width; header height vs fixed logo size; no View Transitions existed).
  - **Not done / needs you**: (a) official press car images (D31); (b) official Fownix logo (D32); (c) cutout flaws: chery-tiggo-8-pro (ghost at right rear wheel), dongfeng-aeolus-ax7 (thin leftover at right), haval-h6 and jac-j7 (small antenna/pole) can be improved by AI enhancement.
  - Also fixed a latent bug: package.json lacked embla-carousel-auto-scroll (clean installs failed).
  - Dev tooling added: playwright-core, @imgly/background-removal-node, fit-curve, potrace, svgo (all devDependencies, none shipped). `npm run cars` rebuilds car images.
- [x] Stage 03d polish: hero CTA centred (checked at 5 widths), sticky bar appears only after hero CTAs leave the viewport, models carousel autoplay + peeking neighbours + dots. Lighthouse mobile perf 95. Screenshots: `qa/screenshots/03d/`. Fownix text logo approved (closed).
  - **Sajjad: please download** professional press images into `web/../assets-source/cars/<slug>.jpg` (3/4 front, facing left, ≥1600px, clean/studio background, no watermark), then run `npm run cars` in web/. Not downloadable by me: no direct files found. Models: `chery-tiggo-8-pro`, `geely-monjaro`, `haval-h6`, `jac-j7`, `exeed-txl`, `dongfeng-aeolus-ax7`, `baic-x55`, `fownix-fx` (Chery Omoda 5). Places to look (not verified as downloadable): Geely global Monjaro page https://global.geely.com/en/models/monjaro and Geely PR (geely.global.pr@geely.com); https://www.carz.com.my/webview/2025/11/2026-chery-tiggo-8-pro-debuts-in-china-fifth-gen-model-two-exterior-styles and https://www.dubicars.com/new-cars/chery/tiggo-8-pro-max/images (Chery); Iranian importer sites (mvmco.ir unreachable from here). Netcarshow has no pages for these Chinese brands.
- [x] Stage 03e car photos: all 8 cars now come from Sajjad's files (map in web/scripts/process-cars.mjs, notes in assets-source/cars/SOURCES.md). Same canvas 1600x1067 (3:2 kept for the cards), car width 82%, centred, tyres on 84% ground line, all face left (Fownix mirrored), plate covered, no halos. Card floor shadow and hero reflection moved to the new ground line. Hero = Monjaro. QA: qa/screenshots/03e/ (sheet.jpg, models, brands, hero at 375 and 1440); re-run with node scripts/shots-03e.mjs against preview on 4322.
  - Notes: JAC J7 source is only 500px so its file is 742px wide (upscale capped at 1.3x, slightly soft on retina). BAIC X55 and Dongfeng were cut out locally (edges look clean). Monjaro keeps a faint baked shadow patch under the bumper.
- [x] Stage 04 inner pages: /services/ (cards link to /contact/?service=<slug>#form, CtaBand), /equipment/ hub (+ why block), /equipment/[slug]/ x4 (problem, what it does, benefits, steps, FAQ + FAQPage schema, related, CTA; image = ImageSlot until scenes G2-G5 exist), /brands/ (note + CTA), /about/ (story lorem Todo, values, standards, stats Todo). Breadcrumbs + BreadcrumbList come from PageLayout. lint:copy OK, 15 pages, no horizontal scroll at 375. QA: qa/screenshots/04/ (node scripts/shots-04.mjs).
  - Stage 05 must read ?service= in the contact form and pre-select the matching service (see BACKLOG).
- [x] Stage 05 contact + form + PHP + FAQ/privacy/404. /contact/ cards (Todo where data missing), route buttons (Neshan/Balad/Google from site.geo, Todo until set; no iframe), ContactForm (F1-F3,F5-F7: Persian digit normalisation, inline Persian errors, focus first invalid, success state, ?service= and ?brand= pre-select, dev mock). public/api/contact.php + config.example.php + README.md (honeypot, 3s min time, 5/hour/IP file rate limit, Origin check, leads.csv, plain-text mail). /faq/ already done in Stage 03, /privacy/ drafted, 404 links home/services/contact. QA: qa/screenshots/05/ (node scripts/shots-05.mjs against dev server 4321). Verified in dev: pre-select, errors, success.
  - **PHP untested locally** (php not installed; contact.php never executed, not even a syntax check). Test on the host after configuring config.php, or install PHP and run php -S localhost:8080 -t dist.
  - Production build only proves the form posts to /api/contact.php; the fetch path is not exercised (dev mocks it).
- [x] Stage 06 SEO/perf/a11y/QA/release. Lighthouse mobile (preview build): / perf 95, a11y 100, BP 100, SEO 100 (LCP 2.8s, CLS 0); /equipment/road-simulator/ 100/100/100/100 (LCP 0.8s); /contact/ 100/100/100/100. Brief targets (perf>=90, SEO 100, a11y>=95, BP>=95) met. Fixed: carousel dots now 24px hit targets (target-size), heading jumps on /services/ and /equipment/ (sr-only h2), robots.txt is now generated from SITE_URL (src/pages/robots.txt.ts). New scripts: npm run audit (SEO, JSON-LD parse, headings, Arabic ي/ك, ZWNJ, dev pages, sitemap), npm run contrast (all token pairs pass AA; red-600 icons 3.97 vs 3 needed), node scripts/a11y-walk.mjs (focus ring on every stop, no keyboard trap, form labels + aria-live), npm run release -> release/alborz-khodro-YYYYMMDD.zip (dist + DEPLOY.md, git-ignored). docs/05 got the todo list grouped by page. Lighthouse JSON in qa/lighthouse/.
  - **Before the real release**: set SITE_URL when building (current zip has the placeholder domain alborz-khodro.example), fill client data, create api/config.php on the host. See web/DEPLOY.md.
  - Not done: PHP still untested locally; dist/fonts also ships unused Readex Pro files (small, BACKLOG); home LCP 2.8s is the hero image.
- [x] Temporary GitHub Pages preview: https://sajjadjavazi.github.io/alborz-khodro/ (workflow .github/workflows/pages-preview.yml, post-build web/scripts/pages-base.mjs prefixes URLs with /alborz-khodro and adds noindex + robots Disallow). TEMPORARY: noindex, form does NOT send (no PHP on Pages), placeholder domain. Hero car is now Tiggo 8 Pro. Locally on Windows Git Bash run the script with MSYS_NO_PATHCONV=1 (bash rewrites /alborz-khodro into a Windows path); CI on Linux is fine.

## Next step
Wait for client data (docs/05) and scene images G1-G8 (docs/06), then rebuild with SITE_URL and deploy per web/DEPLOY.md.

## Open questions (for Sajjad / client)
1. «تعمیرگاه مجاز» claim — confirm with client before using on site (legal). Until then: «تخصصی».
2. Client data list: docs/05-client-data-needed.md.
3. Domain name (needed for canonical/sitemap before final build).
4. Credit line in footer («طراحی و توسعه: …»)? Default: none.
5. **Missing files** (drop manually): `web/src/assets/brands/fownix.svg` (single-color, then import it in `src/data/brands.ts`). Car photos are all present now.
6. Confirm what «Fownix FX» is (which car) so a correct photo can be chosen.

## Feedback from Sajjad
### 2026-11-30 (before Stage 01) — APPLIED in docs
- ✅ Approves the overall plan, stack, structure, design direction and all decisions except below.
- 🔴 **Car brands MUST show their official logos** (all of them), neat and uniform. Text-only is not acceptable. Responsibility for trademark use is Sajjad's. → spec/design/stage 02–04 updated.
- 🔤 Likes Peyda's look but **free fonts only**. Peyda has no official free version → not used. Closest free: Readex Pro (default) / Estedad. Claude Code decides in Stage 01 via the specimen page.
- 🖼️ Every brand/model gets a real car photo from the internet; mechanic/garage scenes AI-generated in billboard style (docs/06-image-plan.md).
- 🏷️ Generated scenes must carry Alborz Khodro branding: logo on garage walls, on uniforms, on equipment where natural; mechanics clean and neat (test image looked too dirty). Details: docs/06-image-plan.md §B. Nothing to generate now.
- Stage 01 has NOT started yet.

### 2026-11-30 (after Stage 03, phone review) → turned into docs/prompts/stage-03b-fixes.md
- Logo: vectorize `based-images/alborz-khodro-logo-iamge.jpg` (cropped by Sajjad) and use everywhere.
- Brand logos: English part only (no Chinese), emblem + wordmark composed if needed, uniform; JAC white-chip look rejected.
- Car photos: same good angle for all, plates covered with an Alborz Khodro dealer plate, logo watermark top corner. Fownix FX = Chery Omoda 5.
- Design: drop billboard-inspired shapes (cut corners). Soft radius everywhere + glassmorphism. Less dry, more fluid. Billboards = facts/colors only.
- Home: lean landing; contact/hours/stats belong to their own pages.
- Mobile menu doesn't work → fix + smooth glass sheet.
- Carousels not swipeable on mobile, ugly scrollbar on desktop → Embla.
- No dashes in any copy.
- Location: Fardis, Alborz; "first" claims scoped to Alborz province.
- Client questionnaire rewritten: docs/05-client-data-needed.md.
- Page-specific tweaks: collect after Stage 06 in one batch.

### 2026-11-30 (after Stage 03b) → docs/prompts/stage-03c-fixes.md
- Design direction approved. New functional bugs: glass flash in navbar on navigation; hover halo spills to other cards; logos overlap in strip (desktop+mobile) and loop not seamless; compact header cuts logo; mobile CTA wraps; no wordmark beside mobile logo; site feels sluggish; logo vector copies JPEG bumps (needs straight lines/smooth curves); Dongfeng too wide, JAC stacked/ugly, Fownix tiny; hero car photo weak; car photos should be official press images. Address = «البرز، فردیس». Claude Code must save QA screenshots to qa/screenshots/ for the advisor.

### 2026-11-30 (after Stage 03c) → docs/prompts/stage-03d-fixes.md
- Overall approved, much better. Fownix text logo approved.
- Hero CTA row not centred on mobile, buttons too wide. Sticky CTA bar should appear smoothly only when hero CTAs are off-screen.
- Models carousel: needs autoplay + visible peeking neighbours.
- Car cutouts look amateur: need professional press images (Iranian importer/media sites as sources; manual download fallback by Sajjad).

## Known issues
- Not checked in a real 1280px desktop browser (pane was ~550px wide) — check header nav at ≥1024px on localhost.
- JAC logo shown on white chip (`plate`), Fownix = text tile; JAC J7 + Fownix FX car photos = ImageSlot.
- `scenes/` empty (no generated G1–G8 yet) → ImageSlot fallbacks.
