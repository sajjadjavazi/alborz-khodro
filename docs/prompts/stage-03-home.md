# Stage 03 — Home page (P1)
Read: CLAUDE.md, HANDOFF.md, docs/06-image-plan.md §B–C, docs/02-spec.md §3–4, docs/03-design-system.md (whole). Reuse Stage-02 components; create new section components in `src/components/home/`.

## Tasks
Build the 9 sections of 02-spec §3 in order. Mobile-first at 360px, then md/lg.
- Hero: H1 + sub + 2 CTAs + 3 badges + speed stripes + scene G1 (fallback ImageSlot).
- Add a **Models carousel** after the brand strip: CSS scroll-snap cards with car photo + brand logo + model name (from brands.ts). LCP must be text, not image.
- Brand strip: CSS marquee of **official logos** via `BrandLogo` (mono-light on navy, color on hover/focus, equal optical height), pause on hover/focus, static wrap under reduced-motion.
- Featured equipment: road simulator = large card with red glow; 3 others as smaller cards; each links to `/equipment/<slug>/`. Use copy line «با دستگاه شبیه‌ساز جاده، دیگه هزینه اضافی نمی‌کنی».
- Services bento (mist background section for rhythm), Why us, Process steps, Stats (Todo placeholders), FAQ teaser (`<details>`), CTA band.
- Page SEO: title «البرز خودرو | تعمیرگاه تخصصی خودروهای چینی در کرج», description with keywords S8 (natural Persian, ≤155ch). JSON-LD: AutoRepair + WebSite.

## Quality bar
Looks like a premium automotive brand, not a template: strong typographic hierarchy, generous spacing, consistent angled cuts, max 2 accent usages per viewport. No lorem in headings. No fake numbers.

## Acceptance
- No horizontal scroll at 360px; tap targets ≥44px; Lighthouse (mobile, `npm run preview`) Perf ≥90, A11y ≥95, SEO 100 — record scores in HANDOFF.
- Build passes, commit + push, HANDOFF updated (include list of placeholders Sajjad should review).
