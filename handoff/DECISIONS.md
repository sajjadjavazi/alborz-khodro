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
