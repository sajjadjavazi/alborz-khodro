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

## 2026-11-30 — Stage 03c (stability and polish)
- QA: `web/scripts/shots.mjs` (playwright-core + Edge) writes qa/screenshots/03c/<block>/ at 375 and 1440 (top, full, scrolled, logos, models, equipment, menu, hover, midnav). Folders: 00-baseline, 01-glass-header, 05-logos, 06-hero-cars, 99-final.
- Glass architecture: backdrop-filter only on header, menu sheet, sticky bar (+ menu backdrop). Faux glass elsewhere, in-card hover glow, no reveal/entrance animation, no smooth scroll, header compaction via IntersectionObserver, no blur-filter glows, grain without blend mode.
- Header: fixed + spacer (no layout shift), logo and wordmark lockup on mobile and desktop, logo height derived from header height.
- Logo master rebuilt with straight lines and few Beziers (logo-master.mjs); check image assets-source/logo-check-v2.png; icons, OG, plate regenerated.
- Brand logos: fixed boxes, aspect-based ink balance, Dongfeng = emblem + DONGFENG, JAC = emblem + JAC side by side, list rendered x3 for a seamless Embla loop.
- Cars: background removal (imgly, local) + same canvas/scale/baseline, transparent WebP, dealer plate, CSS backdrop and floor shadow; hero car floats with glow and reflection.
- Address format «البرز، فردیس». Hero CTA one line on 375.
- Fixed: package.json was missing embla-carousel-auto-scroll in 03b (build failed on a clean install).
- Lighthouse mobile (preview): Perf 96, A11y 100, BP 100, SEO 100 (LCP 2.2s, CLS 0.019, TBT 100ms).

## 2026-11-30 — Review after Stage 03c
- stage-03d-fixes prompt (hero CTA centring, smart sticky bar, carousel autoplay/peek, pro car photos).

## 2026-11-30 — Stage 03d (small polish)
- Hero CTA row centred (flex, gap 12, 52px high, min-w 140, primary max 60%); verified equal side margins at 360/375/393/412/430.
- Sticky CTA bar: hidden until the hero CTA row (home) or page hero (other pages) scrolls out; slides up + fades (250ms), hides again on return; hidden on /contact/; body bottom padding only while visible; reduced motion = plain show/hide.
- Models carousel: embla-carousel-autoplay (3.5s, loop, pause on touch/hover/focus, resume after 5s), centred 76% slides with dimmed/scaled neighbours below lg, bleed to screen edge, dot indicators (active red and wider).
- Car photos: no professional press images could be downloaded (see HANDOFF); current cutouts kept.
- Lighthouse mobile (preview, performance only): 95 (LCP 2.8s, CLS 0.016). Screenshots: qa/screenshots/03d/ (script: web/scripts/shots-03d.mjs).

## 2026-11-30 — Car photos provided by Sajjad
- stage-03e-cars prompt (uniform framing, mirror Fownix FX).

## Stage 03e: car photos from Sajjad
- Rewrote web/scripts/process-cars.mjs (slug to file map, avif/png/webp/jpg, mirror Fownix, manual plate quads, pixel-level body mask, uniform canvas) and added scripts/cars-sheet.mjs, scripts/shots-03e.mjs.
- Regenerated all 8 images in web/src/assets/cars/. CarCard floor shadow and Hero reflection aligned to the 84% ground line.

## Stage 04: inner pages
- Rebuilt services, equipment hub, equipment detail template, brands and about pages; ServiceCard got a cta option; added scripts/shots-04.mjs.

## Stage 05: contact, form, PHP, privacy, 404
- Added ContactForm.astro, src/scripts/contact-form.ts, public/api/{contact.php,config.example.php,README.md}; rewrote contact and privacy pages; 404 links; scripts/shots-05.mjs.

## Stage 06: SEO, QA, release (v0.1.0-preview)
- Added audit, contrast, a11y-walk, release scripts and DEPLOY.md; generated robots.txt; fixed dots target size and heading order; todo list added to docs/05.
