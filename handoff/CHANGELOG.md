# CHANGELOG
## 2026-11-30 — Planning
- Project docs (brief, brand data, spec, design system, architecture), stage prompts 01–06, handoff files.
- GitHub private repo `sajjadjavazi/alborz-khodro` created (empty).

## 2026-11-30 — Feedback round 1 (before Stage 01)
- Official car-brand logos now required (01-brand-data, 02-spec, 03-design-system, 04-architecture, stages 02/03/04, D5 revised).
- Fonts: free only; Peyda dropped; Readex Pro default, Estedad alternative (D4 revised, stage 01 updated).

## 2026-11-30 — Feedback round 2
- New docs/06-image-plan.md: real car photos per model (Wikimedia/official), AI-generated garage scenes G1–G8, folder `assets-source/`. Stages 02/03/04 updated.
- Scene branding rules added (logo on walls/uniforms, clean mechanics).

## 2026-11-30 — Stage 01 (setup)
- git init (main) + .gitignore + origin; `web/` scaffolded (Astro 7, Tailwind v4, sitemap, sharp).
- Color sampling script + logo reference crop; placeholder SVG logo (mark/full/favicon) + `Logo.astro`.
- `global.css`: theme tokens, RTL base, focus ring, reduced-motion; self-hosted Estedad + Readex Pro.
- `/dev/fonts/` specimen (dev-only), `faNum.ts`, `npm run todo`, temp `index.astro`.

## 2026-11-30 — Stage 02 (layout system, components, content data)
- `src/data/*`: site, nav, services (7), equipment (4), brands (8, 7 logos), faq (3×4), lorem, scenes, types (TODO_CLIENT).
- Assets: 7 official logos + 6 car photos (optimized webp), SOURCES.md for both; helper scripts in `web/scripts/`.
- `lib/`: seo, schema (AutoRepair/WebSite/BreadcrumbList/FAQPage/Service), contact, faNum.
- Layouts (Base, Page) + 25 components (Header, MobileMenu, StickyCta, Footer, OpeningBanner, SeoHead, BrandLogo/BrandCard, EquipmentCard, ServiceCard, FaqList, StepList, StatGrid, CtaBand, Breadcrumbs, Todo, ImageSlot, Stripes, Icon …).
- Stub pages for all routes (+404, equipment/[slug]); `/dev/components/` showcase (dev-only); robots.txt, webmanifest, og-default.png.

## 2026-11-30 — Stage 03 (home page)
- `components/home/`: Hero, BrandStrip (CSS marquee), ModelsCarousel (scroll-snap), FeaturedEquipment (road simulator large + glow), ServicesBento (mist), WhyUs, Process, Stats (all TODO), FaqTeaser (mist); + CtaBand. `index.astro` assembled, SEO title/description, AutoRepair + WebSite JSON-LD.
- Contrast tokens red-400/red-700; footer links + banner close ≥44px.
- Lighthouse (mobile, preview build, headless Edge): Perf 98 · A11y 100 · Best-practices 100 · SEO 100 (LCP 1.9s, CLS 0, TBT 10ms).

## 2026-11-30 — Review after Stage 03
- Design system v2 (glass, soft radius), stage-03b-fixes prompt, client questionnaire rewritten.

## 2026-11-30 — Stage 03b (review fixes)
- A: CLAUDE.md conventions, brand data (Fardis, Fownix FX = Chery Omoda 5, J7 = Sehol A5), lean home spec, DECISIONS D23 to D26.
- B: logo mark traced from the client's photo (potrace + svgo), white variant, favicon + PNG icons, OG image. Comparison: assets-source/logo-check.png.
- C: all brand logos are white single-color English SVG (traced); Fownix = text wordmark (no official file found).
- D: 8 car photos uniform (face left, 3:2, car ~90% width, dealer plate baked in, navy grade). Background removal NOT done (install blocked).
- E: glass design system v2 (no clip-paths or stripes), layered bg + grain, GlassCard/CarCard etc.
- F: lean home (hero, logo strip, models, equipment, services, process, CTA). Stats, FAQ teaser, why-us removed.
- G: Embla carousels (auto-scroll logos, swipe models). H: menu rebuilt as glass side sheet at body level. I: dash-free copy + `npm run lint:copy` in prebuild; location Fardis.
- Lighthouse mobile (preview): Perf 94, A11y 100, BP 100, SEO 100 (LCP 2.4s, CLS 0.036, TBT 110ms).

## 2026-11-30 — Review after Stage 03b
- stage-03c-fixes prompt; CLAUDE.md QA screenshot rule; qa/ ignored.
