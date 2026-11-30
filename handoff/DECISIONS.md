# DECISIONS log (ADR-lite) — newest at bottom
| # | Date | Decision | Why |
|---|---|---|---|
| D1 | 2026-11-30 | Astro static + Tailwind v4, no framework JS | Cheapest hosting, best SEO/perf, least tokens |
| D2 | 2026-11-30 | Form via PHP on shared host, not SaaS | Foreign form SaaS often blocked/unreliable in Iran; zero cost |
| D3 | 2026-11-30 | Self-host all fonts/assets, no CDN | Iran connectivity |
| D4 | 2026-11-30 | Free fonts only: Readex Pro default, Estedad alternative; Peyda NOT used (no official free version) | Sajjad liked Peyda's look but wants zero font cost |
| D5 | 2026-11-30 | ~~Text wordmarks only~~ → **Official car-brand logos required** (revised same day) | Sajjad's explicit instruction; responsibility accepted by him |
| D6 | 2026-11-30 | Say «تخصصی» not «مجاز» until client proves authorization | Legal |
| D7 | 2026-11-30 | English URL slugs, Persian content | Clean shareable URLs, no encoding issues |
| D8 | 2026-11-30 | Code in `web/`, docs/handoff at repo root | Clear separation; one repo |
| D9 | 2026-11-30 | Stack versions installed: Astro 7.4.x, Tailwind 4.3.x via `@tailwindcss/vite`, `@astrojs/sitemap` 3.7, sharp (dev). `trailingSlash:'always'`, `site` from `SITE_URL` (placeholder default) | `astro add tailwind` wired the Vite plugin itself (no `@astrojs/tailwind`) |
| D10 | 2026-11-30 | Color sampling on `photo_3` (median, 2560px): navy bg near logo `#0C0F42`, lower area `#1C0E3C`, red mark `#E00013` (other red area `#A00228` = shaded). Photo exposure/glare makes navy darker than design token. **Tokens kept** (`#1F1D5E` navy-800, `#E3121E` red-600): red within ~ΔE of sample; navy is a lit-up/UI-friendly version, and navy-950/900 already cover the darker sampled values | Billboard print/photo ≠ screen; avoids muddy dark UI |
| D11 | 2026-11-30 | **Brand font = Estedad** (`--font-brand: "Estedad","Readex Pro","Vazirmatn",Tahoma`); Readex Pro kept self-hosted as fallback/Latin-mix option. Specimen glyph check (پ چ ژ گ ک ی ئ ؤ ة آ, Persian digits, ZWNJ) passed for both. Why Estedad: compact, rounder bold weights closest to Peyda billboard look; Readex Pro Persian is wider (headlines wrap earlier) though its Latin is nice. Sajjad can override | D4 path: default was Readex Pro, but the specimen favored Estedad |
| D12 | 2026-11-30 | Dev-only pages: `src/pages/dev/*` removed from `dist` by a tiny integration (`astro:build:done`) in astro.config.mjs + excluded from sitemap | Keeps `pages/dev/fonts.astro` as the spec says without shipping it |
| D13 | 2026-11-30 | Fonts via `@fontsource-variable/{readex-pro,estedad}` woff2 (arabic + latin subsets only), OFL LICENSE copied to `public/fonts/`; custom `@font-face` with `font-display:swap` | Self-host, no CDN |
| D14 | 2026-11-30 | Brand logos from Wikimedia Commons (Chery/Geely/Haval/Dongfeng SVG; JAC/Exeed/BAIC PNG trimmed). Multi-tone logos that break when flattened to white (JAC) use `plate: true` → color logo on a white chip; others use CSS `.logo-mono` (white, color on hover). Fownix logo not found → text tile fallback | Sajjad's logo requirement; no stall |
| D15 | 2026-11-30 | Car photos from Commons (CC0 / CC BY-SA 4.0) for 6 of 8 models; JAC J7 + Fownix FX missing (only rear/taxi-livery photos for J7; Fownix FX model not verifiable) → ImageSlot. CC BY-SA requires attribution → credits line planned (BACKLOG) | Don't show a wrong car |
| D16 | 2026-11-30 | Originals in `assets-source/{cars,logos}` are git-ignored (size); URLs/licences recorded in SOURCES.md; reproducible via `web/scripts/process-assets.mjs` | Keep repo light |
| D17 | 2026-11-30 | Icons: own hand-drawn 24px stroke set (`components/icons/paths.ts` + `Icon.astro`), no third-party license | Zero attribution/licence risk |
| D18 | 2026-11-30 | `ContactForm` component deferred to Stage 05 (form logic lives there). `lib/contact.ts` centralises tel/phone display; header, mobile menu, sticky bar, footer, CtaBand and AutoRepair schema all read `site.ts` | Single source for NAP |
| D19 | 2026-11-30 | Windows curl needs `--ssl-no-revoke`; Node scripts use `NODE_OPTIONS=--use-system-ca`. Commons API rate-limits (retry with delay) | Env quirk for future asset fetches |
| D20 | 2026-11-30 | Added contrast tokens `--color-red-400 #ff5a63` (small text on navy) and `--color-red-700 #c40f1a` (small text on light); `red-500/600` stay for large text/fills only | Lighthouse color-contrast flagged 3.7–4.4:1 |
| D21 | 2026-11-30 | Home `<title>` set via new `rawTitle` prop (SeoHead/BaseLayout) to match spec «البرز خودرو \| تعمیرگاه تخصصی خودروهای چینی در کرج» | Spec wording differs from the «page \| brand» pattern |
| D22 | 2026-11-30 | Marquee track forced `direction:ltr` (loop = translateX(-50%) of two copies); duplicate copy hidden + aria-hidden; under reduced-motion becomes a centered wrap | RTL would reverse the loop math |
| D23 | 2026-11-30 | Glass design system v2 (billboard style dropped: no clip-paths, stripes). Mapped from 03b "D12" | Sajjad review of Stage 03 |
| D24 | 2026-11-30 | Embla carousels (embla-carousel + auto-scroll) replace CSS marquee/scroll-snap. Mapped from 03b "D13" | Touch swipe + no scrollbar |
| D25 | 2026-11-30 | No dashes as separators in user-facing copy; enforced by `npm run lint:copy` in prebuild. Mapped from 03b "D14" | Sajjad copy rule |
| D26 | 2026-11-30 | Location is Fardis (فردیس), Alborz; "first" claims scoped to استان البرز. Mapped from 03b "D15" | Client fact |
| D27 | 2026-11-30 | Mobile menu root cause: the menu panel (position:fixed; inset:0) lived INSIDE the header, whose backdrop-filter makes the header the containing block for fixed descendants, so the panel was clipped to the 64px header. Fix: sheet rendered at body level (MenuSheet.astro), toggle button stays in header | Reproduced at 375px (menu rect height 64) |
| D28 | 2026-11-30 | Background removal (@imgly/background-removal-node) not installed: the install command was blocked by the session's permission classifier. Car photos keep original backgrounds with uniform crop, grade and plates. Hero uses the Monjaro photo with a radial mask instead of a cutout | Needs Sajjad's OK to retry |
| D29 | 2026-11-30 | Logo mark is a trace of a JPEG photo (slightly wobbly edges); replace with client's vector when available | Source quality |
| D30 | 2026-11-30 | Root causes (03c): (1) sluggishness and "interference": ~10 simultaneous backdrop-filter layers (cards, tiles, pills, banner) plus full-screen mix-blend grain, big filter:blur glows and reveal animations; (2) hover halo: box-shadow glow on cards bled onto neighbours; (3) logo overlap: SVG intrinsic size decided width, not the tile; (4) compact header cut the logo because height changed while the logo had a fixed size; (5) no ClientRouter/View Transitions exist in the code, so the navigation "glass flash" was repaint of blurred layers | Fix = D1 faux glass architecture |
| D31 | 2026-11-30 | Official press car images NOT obtained (galleries gated, no downloadable files found); Commons photos are cut out and unified instead | See assets-source/cars/SOURCES.md |
| D32 | 2026-11-30 | Fownix logo still missing (fownix.ir geo-gated redirect, mvmco.ir unreachable, no Commons file): text wordmark remains | Needs client file |
| D33 | 2026-11-30 | Fownix text wordmark logo approved by Sajjad (closes D32) | Client feedback |
| D34 | 2026-11-30 | Sticky CTA visibility driven by IntersectionObserver on `[data-sticky-target]` (hero CTA row on /, page hero in PageLayout); no scroll listener except as fallback | 03d |
| D35 | 2026-11-30 | Press car images not obtained in 03d time box (netcarshow lacks these Chinese brands; official galleries gated or not downloadable). Manual download list in HANDOFF | 03d |

## D33 (Stage 03e): canvas kept 3:2 (1600x1067), ground line 84%, car width 82%
Why: cards and hero reflection are built for 3:2; 16:9 would crop or letterbox. Car height capped at 74% so tall SUVs (X55) still fit. Small sources get a smaller same-shaped canvas (upscale <= 1.3x) instead of a blurry 1600px file.

## D34 (Stage 05): extra optional field "خدمت مورد نیاز" in the form
Why: the services page passes ?service=<slug>; spec F1 had no service field to pre-select. Optional select, also saved in leads.csv.
