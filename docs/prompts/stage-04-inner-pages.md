# Stage 04 — Services, Equipment (hub + 4 details), Brands, About
Read: CLAUDE.md, HANDOFF.md, docs/06-image-plan.md, docs/02-spec.md §1, §4, §6(S3,S5), docs/01-brand-data.md (equipment, services, brands).

## Tasks
1. `/services/`: intro, ServiceCard grid (icon, title, short, «درخواست مشاوره» link with `?service=<slug>` that pre-selects the form field), Service JSON-LD list, CTA band.
2. `/equipment/`: hub with 4 EquipmentCards (featured first) + short "چرا تجهیزات مهم است" block.
3. `/equipment/[slug]/` via `getStaticPaths` from `equipment.ts`: hero-lite (titleFa + titleEn ltr), «مشکل چیست؟», «این دستگاه چه می‌کند؟», benefits list, 4-step process, mini FAQ (FAQPage schema), ImageSlot(s), related equipment, CTA. Copy: realistic and general (how this class of machine works) — no invented specs/brands/durations; unknown specifics → Todo.
4. `/brands/`: BrandCard per brand (**car photo from docs/06-image-plan §A** + **official logo in color** + huge Latin model name typography, Persian names, models list), note «لیست کامل برندها به‌زودی» as Todo, CTA «خودروی شما در لیست نیست؟ تماس بگیرید».
5. `/about/`: story (lorem in Todo), values (تخصص، شفافیت، تجهیزات روز، قطعات اورجینال), standards section, stats (Todo), CTA.
6. Breadcrumbs + BreadcrumbList schema on all.

## Acceptance
- 4 equipment pages generated at build; each has unique title/description/H1.
- `?service=` pre-select works (verified after Stage 05 form exists — leave a BACKLOG note if needed).
- Build passes, commit + push, HANDOFF updated.
