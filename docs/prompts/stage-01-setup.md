# Stage 01 — Setup, tokens, fonts, logo, git
Read: CLAUDE.md, handoff/HANDOFF.md, docs/01-brand-data.md (colors+logo sections), docs/03-design-system.md, docs/04-architecture.md.

## Tasks
1. **Git**: in repo root `git init -b main` (if not already), create `.gitignore` per 04-architecture, add remote `origin https://github.com/sajjadjavazi/alborz-khodro.git`.
2. **Scaffold** `web/` with `npm create astro@latest web -- --template minimal --typescript strict --no-install --no-git`, then `npm install`. Add Tailwind v4 with `npx astro add tailwind` (verify against current Astro docs). Add `@astrojs/sitemap`. Configure `trailingSlash: 'always'`, `site` from `SITE_URL` env with placeholder default. If the npm registry is slow/blocked, report it and stop (do not hunt mirrors on your own).
3. **Color sampling**: with a small Node script (use `sharp`, devDependency) sample median colors from `based-images/photo_3_2026-11-30_11-15-17.jpg` (navy background area ~ x=1300..1700,y=1900..2000 in 2560px original; red logo area ~ x=1250..1400,y=1250..1330). Update tokens in `docs/03-design-system.md` + `global.css` if they differ meaningfully. Log values in DECISIONS.md.
4. **Logo**: crop the logo lockup region (see 01-brand-data) to `web/src/assets/brand/logo-reference.png`. View it, then hand-author `logo-mark.svg` (red A/peak + swooshes, viewBox tight, flat red fill) and `logo-full.svg` (mark + «البرز خودرو» + `ALBORZ AUTO`). For the Persian wordmark use live text in the `Logo.astro` component (brand font, weight 800) rather than paths. Keep it clean and simple; it is a placeholder until the client's vector arrives (note in BACKLOG). Generate `favicon.svg` from the mark.
5. **Global styles**: `src/styles/global.css` with `@import "tailwindcss";`, `@theme` tokens from 03-design-system, base RTL (`html{direction:rtl}`), focus ring, selection color, reduced-motion reset.
6. **Fonts**: download into `web/public/fonts/` with their LICENSE files: Readex Pro (variable woff2, Arabic+Latin subset) and Estedad (variable woff2). Sources: official GitHub/Google Fonts repos via npm packages (`@fontsource-variable/readex-pro`, Estedad from its GitHub release) — copy only the needed woff2. Declare `@font-face` with `font-display:swap`. Free/OFL fonts only — do NOT add Peyda or any commercial font.
7. **Font specimen** `src/pages/dev/fonts.astro` (dev-only, excluded from build): same sample block rendered in Readex Pro and Estedad side by side (goal: closest to Peyda-style geometric billboard lettering): H1 «تعمیرگاه تخصصی خودروهای چینی», paragraph, digits «۰۱۲۳۴۵۶۷۸۹», mixed «چری تیگو ۸ پرو (Chery Tiggo 8 Pro)», letters «پ چ ژ گ ک ی», weights 400/600/800, on navy and on light bg. Flag any missing glyph.
8. **Helpers**: `src/lib/faNum.ts` (Latin→Persian digits, number formatting with fa-IR), `scripts/list-todos.mjs` + `npm run todo`.
9. Temporary `src/pages/index.astro`: navy page with logo + H1 to prove tokens/fonts work.

## Acceptance
- `npm run dev` serves http://localhost:4321 showing the logo, Persian H1 in brand font, correct navy/red.
- `/dev/fonts/` works in dev; `npm run build` succeeds and output has no `/dev/` pages.
- First commit pushed to `origin main`.
- HANDOFF.md updated with: sampled colors, font verdict (Readex Pro Persian OK?), screenshots not required. Pick the font that best matches the billboard/Peyda look and passes the glyph check; set it as `--font-brand`, record why in DECISIONS.md (Sajjad can override later).
