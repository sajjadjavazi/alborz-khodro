# Stage 02 — Layout system, components, content data
Read: CLAUDE.md, HANDOFF.md, docs/02-spec.md §1–2 §4, docs/03-design-system.md (Components, Signature), docs/04-architecture.md (content model). Skim docs/01-brand-data.md for content.

## Tasks
1. **Data files** in `src/data/` exactly per content model, filled from 01-brand-data (real facts) + `TODO_CLIENT` for unknowns: `site.ts, nav.ts, services.ts (7), equipment.ts (4, road-simulator featured), brands.ts (8 + models), faq.ts (3 groups × 4–5 Q, draft answers that only use known facts; otherwise lorem inside Todo), lorem.ts` (standard Persian lorem: «لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ…» in short/medium/long).
1b. **Official car-brand logos (required)**: for each brand in brands.ts (chery, geely, jac, haval, exeed, dongfeng, fownix, baic) get the official logo into `web/src/assets/brands/<slug>.svg`. Source order: Wikimedia Commons SVG (`https://commons.wikimedia.org/wiki/Special:FilePath/<File_name>.svg`) → brand's official website SVG/PNG. Prefer the emblem+wordmark horizontal version if available, else the emblem. Clean the SVG (remove metadata, keep viewBox). Record file source URL per brand in `web/src/assets/brands/SOURCES.md`. If a download fails (network), keep a neutral placeholder tile with the brand name, list the missing ones in HANDOFF "Open questions" so Sajjad can drop files manually — do not stall.
1c. **Car photos (required)**: follow docs/06-image-plan.md §A — download one photo per model into `assets-source/cars/`, write SOURCES.md, create optimized copies in `web/src/assets/cars/`, add `image` field to each model in brands.ts. Missing ones → ImageSlot + HANDOFF note.
   Also copy any files present in `assets-source/generated/` to `web/src/assets/scenes/` (webp, ≤1600px) and expose them in `src/data/scenes.ts` keyed by id (G1..G8); missing ids fall back to ImageSlot.
   Build `BrandLogo.astro` (props: brand, tone: 'mono-light'|'color', height) with per-brand `logoScale` for optical balance.
2. **Lib**: `lib/seo.ts` (title/description builder), `lib/schema.ts` (JSON-LD builders: AutoRepair, WebSite, BreadcrumbList, FAQPage, Service — skip any field that is TODO_CLIENT).
3. **Layouts**: `BaseLayout.astro` (html lang/dir, SeoHead, skip-link, Header, slot, Footer, StickyCta, opening-soon banner), `PageLayout.astro` (inner-page hero-lite with H1 + intro + Breadcrumbs).
4. **Components** (all from 03-design-system list; inline SVG icons in `components/icons/`). Header with mobile full-screen menu (tiny vanilla script: toggle, Esc, focus trap, scroll lock, aria-expanded). StickyCta per G2. Todo + ImageSlot per G5.
5. **Stub pages** for every route in 02-spec §1 using PageLayout with correct title/description and a "در حال ساخت" section — so navigation is complete.
6. Dev page `/dev/components/` showcasing every component variant (excluded from build).

## Acceptance
- All routes render, nav works on 360px and 1280px; mobile menu keyboard-accessible.
- Changing a phone number in `site.ts` updates header, footer, sticky bar, schema.
- `npm run todo` lists every TODO_CLIENT. Build passes. Commit + push. HANDOFF updated.
