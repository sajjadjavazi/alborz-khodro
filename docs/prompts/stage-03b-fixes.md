# Stage 03b — Review fixes (global, before Stage 04)   · Effort: High
Read: CLAUDE.md, handoff/HANDOFF.md, docs/03-design-system.md (**v2, fully rewritten — re-read it**), docs/06-image-plan.md, this file.
Sajjad reviewed Stage 03 on a phone. These are global changes that Stages 04–06 build on. Do them in the order below; commit after each block (A…H) so progress is safe.

## A. Doc bookkeeping (do first, quick)
1. `CLAUDE.md` → Conventions, add:
   - "Design comes from docs/03-design-system.md only. based-images/ are a source of facts and colors, never of layout or style."
   - "No dashes (— – ' - ') as separators in any user-facing text."
   - "Location: Fardis (فردیس), Alborz province. 'First/best' claims are scoped to استان البرز."
2. `docs/01-brand-data.md`: location → «فردیس، استان البرز»; Fownix FX = Iranian badge of **Chery Omoda 5** (MVM); JAC J7 = liftback sedan (also sold as Sehol A5).
3. `docs/02-spec.md` §3 Home: replace with the lean order in block F below; §6 S8 keywords: add «تعمیرگاه خودرو چینی فردیس», keep کرج and البرز variants.
4. `handoff/DECISIONS.md`: D12 glass design system v2 (billboard style dropped); D13 Embla carousels; D14 no dashes in copy; D15 location Fardis.

## B. Logo → real vector
Source: `based-images/alborz-khodro-logo-iamge.jpg` (cropped mark: red on navy, good contrast, slight dark edge shadow).
1. Script `web/scripts/vectorize-logo.mjs` (devDeps: `sharp`, `potrace` npm — verify API): upscale 4× (lanczos3) → red mask (`r>140 && g<110 && b<110`, ignore the dark shadow) → light median/blur + re-threshold to smooth edges → potrace (turdSize ~ 100, optTolerance ~ 0.4) → single path, fill `#E3121E`.
2. Clean with `svgo` (keep viewBox, tight bbox). Output: `web/src/assets/brand/logo-mark.svg`. Also `logo-mark-white.svg` (fill currentColor).
3. Verify: render the SVG back to PNG at the source size and compare visually with the source (open both). Iterate thresholds until the peak notch and the two swooshes look identical. Save the comparison PNG in `assets-source/logo-check.png`.
4. Rebuild `logo-full.svg`, `favicon.svg` (+ 32/180/512 PNGs), OG image, and use the new mark everywhere `Logo.astro` is used. Remove `BACKLOG` item "replace reconstructed logo" only partially: keep "get official vector from client".

## C. Brand logos (white, English only, uniform)
Rule: every brand = emblem + **English** wordmark only. Remove any Chinese characters. If a single file with both doesn't exist, fetch emblem and English wordmark separately (Wikimedia Commons / official site) and compose them side by side (emblem left of text, gap = 0.25× height) in one SVG.
- Output all as **single-color SVG, fill="currentColor"**, tight viewBox, rendered white on glass tiles (same tile size everywhere; optical sizing via `logoScale`).
- JAC: do not use the multicolor/badge PNG on a white chip. Get or trace (potrace, same pipeline as B) a flat emblem + "JAC" wordmark.
- Exeed: replace low-res PNG with SVG (trace if needed).
- Fownix: find the official Fownix logo (Wikimedia / fownix.ir / mvmco.ir); trace to SVG if only raster exists.
- Update `web/src/assets/brands/SOURCES.md`. Delete the white-plate (`plate`) variant from BrandLogo.

## D. Car photos (uniform, plates covered, watermark)
Follow docs/06-image-plan.md §A plus:
1. **Consistency**: all 8 cars from the same angle family (front 3/4, car facing the reader's left, eye-level, whole car in frame), current generation, high-res. Prefer manufacturer press/studio shots with plain backgrounds; avoid parking-lot/taxi/rear shots.
   - JAC J7: search "JAC J7 2023/2024", "Sehol A5 Plus", official jac.com.cn / Iranian importer (کرمان موتور) pages.
   - Fownix FX: search "Chery Omoda 5" (current pre-facelift/facelift matching Iranian FX) press images.
2. **Uniform presentation**: try background removal with `@imgly/background-removal-node` (dev-only tool, run locally; AGPL is fine since we don't ship it) to get clean cutouts, then place every car on the same transparent canvas (same scale: car width ≈ 88% of canvas, same baseline) with a soft floor shadow. If removal quality is bad on a car, keep the original photo but apply the same crop + navy gradient overlay. Keep originals in `assets-source/cars/`.
3. **Plates**: on every image where a license plate is visible, cover it with an Alborz Khodro dealer plate: rounded white (or navy) plate, red logo mark + `ALBORZ AUTO`, sized and slightly skewed to match the plate's perspective (estimate the plate quad by viewing each image; use sharp composite with an SVG rendered at that size). Bake this into the processed image.
4. **Watermark**: CarCard shows the logo mark (white, ~28px, 80% opacity) in the image's top-left corner as a CSS overlay (not baked in). Reserve that corner in the crop.
5. If an image still looks poor after this, list it in HANDOFF "Needs AI enhancement" (the advisor will improve it with Canva) and continue.

## E. Global UI: glass + soft shapes (design system v2)
1. Rewrite tokens in `global.css` per v2. Remove all clip-path cut corners, speed stripes and billboard-derived decorations from every component.
2. Build `GlassCard` + glass variants of Button/Badge/Header/StickyCta/Footer blocks; soft radii everywhere.
3. New layered background (light blobs + grain) per v2.
4. Opening-soon banner → slim glass pill under the header (not a full red bar), dismissible, remembers dismissal (try/catch localStorage).

## F. Home: lean, fluid, impressive (rebuild sections; keep data)
Landing shows only what sells. Order:
1. **Hero (full redesign, mobile-first, ~100svh)**: big two-line H1 «تعمیرگاه تخصصی / خودروهای چینی» (second line red-tinted gradient text), one-line sub (no dash), primary CTA «درخواست مشاوره» (red, glow) + secondary glass «تماس» ; 3 glass trust pills; visual: a processed car cutout (Tiggo 8 Pro or Monjaro) floating over a red/navy light blob with soft reflection, OR scene G1 when available. Subtle entrance animation. It must feel premium in the first 2 seconds on a phone.
2. Brand logo strip (Embla auto-scroll, white logos on glass tiles).
3. Models carousel (Embla, CarCards).
4. Featured equipment (road simulator large glass card + 3 compact).
5. Services (compact glass grid, 2 columns on mobile, icon + title only, link to /services/).
6. Process (4 steps, horizontal swipe on mobile or vertical timeline).
7. CTA band (glass panel, red glow).
**Remove from home**: Stats section, FAQ teaser, Why-us long text (merge 3–4 short points into hero pills/equipment copy). Contact details, hours, address belong on /contact/ and footer only; footer hides fields that are still TODO_CLIENT (no dashed "به‌زودی" boxes on the home page; keep `<Todo>` visible only on inner pages).

## G. Carousels (fix: not swipeable, ugly desktop scrollbar)
Replace both current carousels with an Embla-based `Carousel.astro` + small script per v2 (RTL, loop, drag/swipe, no scrollbar, auto-scroll for logos, pause on interaction, reduced-motion respected). Test with touch emulation at 375px and mouse drag at 1280px.

## H. Mobile menu (fix: does not work on mobile)
1. Reproduce at 375px with touch emulation in prod build (`npm run build && npm run preview`), find root cause (script not bundled/executed, z-index under sticky bar/banner, pointer events on SVG, etc.), record it in HANDOFF.
2. Redesign: glass bottom sheet or side sheet (slides from the right in RTL), 350ms smooth ease, backdrop dim + blur, large tap targets, active-page indicator, phone + «درخواست مشاوره» buttons at the bottom, closes on link tap/Esc/backdrop/swipe-down (sheet). Keep focus trap + scroll lock + aria.

## I. Copy sweep
- Replace every dash separator in all text (data files, pages, meta) per the copy rule. Add `npm run lint:copy` (node script) that fails on `—`, `–`, or ` - ` inside `src/data/**` and `.astro` text, and run it in `npm run build` (prebuild).
- «کرج» in hero eyebrow → «فردیس، البرز». "First" claims → «برای اولین بار در استان البرز» only where already present.

## Acceptance
- Logo SVG visually matches the source (comparison image saved). Brand logos: 8/8 white, English only, uniform. Cars: uniform angle/scale, plates covered, watermark visible.
- On 375px (touch emulation): menu opens/closes smoothly; both carousels swipe; no scrollbars; no dashes in text; hero looks premium.
- Lighthouse mobile still ≥ 90 perf / 100 SEO / ≥ 95 a11y (glass must not tank perf).
- `npm run build` passes (incl. lint:copy). Commit + push. HANDOFF: what changed, root cause of menu bug, any images in "Needs AI enhancement". Then STOP and tell Sajjad: next = Stage 04 (effort Medium).
