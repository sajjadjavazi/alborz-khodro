# HANDOFF — current state (update at the end of EVERY session)

## Status
- Current stage: **Stage 01 — DONE** (next: Stage 02)
- Last updated: 2026-11-30 by Claude Code — Stage 01 completed.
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

## Next step
Run Stage 02 (effort: Medium): `Read CLAUDE.md and handoff/HANDOFF.md, then execute docs/prompts/stage-02-skeleton.md exactly.`

## Open questions (for Sajjad / client)
1. «تعمیرگاه مجاز» claim — confirm with client before using on site (legal). Until then: «تخصصی».
2. Client data list: docs/05-client-data-needed.md.
3. Domain name (needed for canonical/sitemap before final build).
4. Credit line in footer («طراحی و توسعه: …»)? Default: none.

## Feedback from Sajjad
### 2026-11-30 (before Stage 01) — APPLIED in docs
- ✅ Approves the overall plan, stack, structure, design direction and all decisions except below.
- 🔴 **Car brands MUST show their official logos** (all of them), neat and uniform. Text-only is not acceptable. Responsibility for trademark use is Sajjad's. → spec/design/stage 02–04 updated.
- 🔤 Likes Peyda's look but **free fonts only**. Peyda has no official free version → not used. Closest free: Readex Pro (default) / Estedad. Claude Code decides in Stage 01 via the specimen page.
- 🖼️ Every brand/model gets a real car photo from the internet; mechanic/garage scenes AI-generated in billboard style (docs/06-image-plan.md).
- 🏷️ Generated scenes must carry Alborz Khodro branding: logo on garage walls, on uniforms, on equipment where natural; mechanics clean and neat (test image looked too dirty). Details: docs/06-image-plan.md §B. Nothing to generate now.
- Stage 01 has NOT started yet.

## Known issues
- none yet
