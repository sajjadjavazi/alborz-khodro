# CLAUDE.md — Alborz Khodro website (read this first, every session)

## What this is
Custom marketing website for **البرز خودرو / ALBORZ AUTO** — a specialist repair shop for Chinese cars in Alborz province (Karaj), Iran.
Static, Persian (RTL), mobile-first, SEO-ready, ~10 page templates, one contact/consultation form.

## Golden rules (cost + quality)
1. **Token budget matters.** Per session read ONLY: this file → `handoff/HANDOFF.md` → the current stage prompt in `docs/prompts/` → the spec sections that stage references. Do not re-read the whole `docs/` folder. Do not open images in `based-images/` except where a stage explicitly says so.
2. **Do exactly the stage.** No extra features, no unrequested libraries. If something is missing or ambiguous, add it to `handoff/BACKLOG.md` (or "Open questions" in HANDOFF) and continue with the documented default.
3. **End of every stage (mandatory):** `npm run build` passes with zero errors → update `handoff/HANDOFF.md` (state + next step), append to `handoff/CHANGELOG.md`, log any decision in `handoff/DECISIONS.md` → `git add -A && git commit` → `git push`.
5. **One stage per session, then STOP.** Never start the next stage on your own. At the end, print for Sajjad (in Persian): what was done, what to check on localhost, and the exact next command + recommended effort (Stage 03 → High, all others → Medium).
6. **Visual QA with screenshots (mandatory for any UI change).** Use Playwright against `npm run preview` to capture 375×812 and 1440×900 of every changed page + interaction states (menu open, hover, scrolled header, during navigation). Save to `qa/screenshots/<stage>/…` (git-ignored; the advisor reads this folder). Look at them yourself before saying a task is done.
4. **Verify library APIs against official docs before using them** (Astro, Tailwind v4 change often). Prefer stable APIs over `experimental` ones.

## Stack (fixed — see docs/04-architecture.md)
- Astro (latest stable, static output) + Tailwind CSS v4 via `@tailwindcss/vite` + TypeScript.
- Zero runtime JS by default. Allowed tiny vanilla scripts only for: mobile menu, form validation/submit. FAQ uses native `<details>`.
- No UI kits, no React, no jQuery, no icon fonts (inline SVG icons only), no external CDNs (Iran: Google Fonts/CDNs are slow or blocked → **self-host everything**).
- Form backend: `web/public/api/contact.php` (runs on any cPanel/PHP shared host). In `astro dev` the form mocks success.

## Folder layout
```
D:\Alborz-Khodro\            ← git repo root (github.com/sajjadjavazi/alborz-khodro, private)
├─ CLAUDE.md                  ← this file
├─ based-images/              ← client billboard photos (READ-ONLY source material)
├─ docs/                      ← specs (SDD). Source of truth. Edit only when a decision changes.
│  ├─ 00-brief.md  01-brand-data.md  02-spec.md  03-design-system.md
│  ├─ 04-architecture.md  05-client-data-needed.md
│  └─ prompts/stage-XX-*.md   ← one prompt per stage
├─ handoff/                   ← living memory between sessions (ALWAYS update)
│  ├─ HANDOFF.md  BACKLOG.md  DECISIONS.md  CHANGELOG.md
└─ web/                       ← the Astro project (all code lives here)
```

## Conventions
- All UI text Persian. Latin only for brand/model names (Chery, Tiggo 8 Pro, X55…) and `ALBORZ AUTO`. Wrap Latin runs in `<span dir="ltr" lang="en">` where they sit inside Persian sentences.
- Numbers shown to users in Persian digits (use the `faNum()` helper).
- Use Persian ی/ک (not Arabic ي/ك) and ZWNJ (نیم‌فاصله) correctly: «خودروهای»، «می‌کنیم».
- Every piece of not-yet-known client data lives in `web/src/data/*.ts` and is marked `TODO_CLIENT`. Never hard-code phone/address/hours inside components.
- Components: PascalCase `.astro` in `web/src/components/`. Data in `web/src/data/`. Pages in `web/src/pages/`.
- Design comes from docs/03-design-system.md only. based-images/ are a source of facts and colors, never of layout or style.
- No dashes (— – ' - ') as separators in any user-facing text.
- Location: Fardis (فردیس), Alborz province. "First/best" claims are scoped to استان البرز.
- Commits: Conventional Commits in English (`feat:`, `fix:`, `docs:`, `chore:`), one commit per stage minimum.
- Windows machine: use npm scripts; avoid bash-only syntax in package.json scripts.
