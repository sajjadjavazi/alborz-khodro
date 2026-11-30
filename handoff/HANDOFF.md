# HANDOFF — current state (update at the end of EVERY session)

## Status
- Current stage: **Stage 03 — DONE** (next: Stage 04)
- Last updated: 2026-11-30 by Claude Code — Stage 03 completed.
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
  - Home has no desktop (≥1024px) visual check yet beyond Lighthouse — please eyeball on localhost at 1280px.

## Next step
**Run Stage 03b first (effort: High):** `Read CLAUDE.md and handoff/HANDOFF.md, then execute docs/prompts/stage-03b-fixes.md exactly.`
Then Stage 04 (effort: Medium): `Read CLAUDE.md and handoff/HANDOFF.md, then execute docs/prompts/stage-04-inner-pages.md exactly.`

## Open questions (for Sajjad / client)
1. «تعمیرگاه مجاز» claim — confirm with client before using on site (legal). Until then: «تخصصی».
2. Client data list: docs/05-client-data-needed.md.
3. Domain name (needed for canonical/sitemap before final build).
4. Credit line in footer («طراحی و توسعه: …»)? Default: none.
5. **Missing files** (drop manually): `web/src/assets/brands/fownix.svg|png` (then import in `src/data/brands.ts`), `assets-source/cars/jac-j7.jpg`, `assets-source/cars/fownix-fx.jpg` (then `node scripts/process-assets.mjs` from `web/`). Exeed logo is low-res (538px).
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

## Known issues
- Not checked in a real 1280px desktop browser (pane was ~550px wide) — check header nav at ≥1024px on localhost.
- JAC logo shown on white chip (`plate`), Fownix = text tile; JAC J7 + Fownix FX car photos = ImageSlot.
- `scenes/` empty (no generated G1–G8 yet) → ImageSlot fallbacks.
