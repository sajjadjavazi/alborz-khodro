# Stage 06 — SEO, performance, accessibility, QA, release package
Read: CLAUDE.md, HANDOFF.md, docs/02-spec.md §6–7, docs/00-brief.md (goals).

## Tasks
1. SEO audit vs S1–S9: unique titles/descriptions, canonical, OG/Twitter, `og-default.png` (1200×630, generated with sharp: navy bg, logo, tagline), sitemap, robots, manifest, favicons, JSON-LD validity (parse each block with JSON.parse in a script).
2. Performance: font subsetting/preload check, no unused JS, CSS size, image formats, CLS. Run Lighthouse mobile on `/`, `/equipment/road-simulator/`, `/contact/` against `npm run preview`; fix to targets.
3. A11y: contrast of all token pairs (script it), keyboard walk-through, headings outline, form errors read by screen reader (aria).
4. Content QA: search for Arabic ي/ك, missing ZWNJ in common words (می‌، ها‌), mixed-direction glitches around Latin model names.
5. `npm run release` → `release/alborz-khodro-YYYYMMDD.zip` containing `dist/` (with `api/`), plus `DEPLOY.md` (upload to public_html, create api/config.php, set SITE_URL before build).
6. Update `docs/05-client-data-needed.md` with the output of `npm run todo` grouped by page.

## Acceptance
Targets of 00-brief met (record numbers in HANDOFF). Zip created. Commit + push + tag `v0.1.0-preview`.
