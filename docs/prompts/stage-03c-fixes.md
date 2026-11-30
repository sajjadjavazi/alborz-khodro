# Stage 03c — Stability & polish fixes (before Stage 04)   · Effort: High
Read: CLAUDE.md (new QA rule), handoff/HANDOFF.md, docs/03-design-system.md (glass rule changed, see §1), this file.
Sajjad likes the new visual direction. Problems are now **functional**: glass artifacts, overlapping sizes, sluggish feel. Fix root causes, not symptoms. Commit after each block.

## 0. QA screenshots (do this first, then after every block)
Set up `web/scripts/shots.mjs` (Playwright; verify API) that builds nothing itself; run against `npm run preview`. Saves to `qa/screenshots/03c/<block>/<page>-<w>.png` at 375×812 and 1440×900 for `/`, `/services/`, `/brands/` plus states: header scrolled (scrollY=600), mobile menu open, a card hovered (desktop), mid-navigation (screenshot 150ms after clicking a nav link). `qa/` is git-ignored. **Open and look at your own screenshots before declaring a block done.** List the folder in HANDOFF.

## 1. Glass architecture (root cause of "interference everywhere" + sluggishness)
- `backdrop-filter` is allowed ONLY on fixed overlays: header, mobile menu sheet, sticky CTA bar, modal/backdrop. Nowhere else.
- Cards, tiles, pills, chips, form fields = **faux glass**: `background: linear-gradient(180deg, rgb(255 255 255/.08), rgb(255 255 255/.03))`, 1px `--glass-border`, `--glass-highlight`. No blur. No glass inside glass.
- Hover: only `transform`/`opacity`/`border-color` (150–200ms). Never animate `backdrop-filter`, `filter`, `box-shadow` spread, or width/height. Glows live inside the element (`isolation:isolate; overflow:hidden` on cards) so nothing bleeds onto neighbours (fixes hover halo on other cards).
- Update docs/03-design-system.md Glass rule accordingly.

## 2. Speed & feel ("parts feel stuck together with effort")
- Content must be visible immediately: remove scroll-reveal that hides content until in view, or limit to a single 250ms opacity fade with no translate and no stagger > 40ms; nothing above the fold animates in.
- Remove `scroll-behavior: smooth` side effects, scroll listeners without `passive:true`, rAF loops not needed. Header compact state via one IntersectionObserver sentinel, not a scroll handler.
- If Astro `<ClientRouter />` / View Transitions is enabled, **remove it** (it causes the blurry glass flash in the navbar area for seconds when navigating, screenshots 2–3). Plain page loads are faster here. If kept for a reason, header must be `transition:persist` + `transition:animate="none"`.
- Target: INP < 100ms, Lighthouse mobile perf ≥ 95 on `/`.

## 3. Header
- Desktop scrolled/compact state: logo is cut off (screenshot 4). Logo height must be derived from header height (e.g., header 72→60px, logo 44→36px); `overflow: visible` not used as a fix.
- Active nav item: simple pill (faux glass, no blur), no animated blur layer.
- Mobile: add the wordmark next to the mark (the empty area beside the logo): «البرز خودرو» (bold, 16px) + `ALBORZ AUTO` (9px, tracking .3em) stacked. Same lockup in desktop header.

## 4. Logo: clean geometry, not a copy of JPEG noise
The traced mark has the right shape but copies pixel bumps. Rebuild a clean master `logo-mark.svg`:
- Use the traced path only as a guide underlay. **Straight edges = straight lines** (the A's outer legs, inner triangle edges, the peak notch edges). **Curves = few smooth cubic Béziers** (the two swooshes / eagle-roof lines). Minimal nodes, no wobble.
- Method: fit lines/curves programmatically (e.g., simplify with high tolerance via `simplify-js`/paper.js `path.simplify()` after potrace with `alphaMax 1.3, optTolerance 1.0`, blur σ≈3 at 4× before threshold), then hand-correct points so the legs are perfectly straight. Keep proportions of the source.
- Verify: overlay new vs source at 400px (save `assets-source/logo-check-v2.png`) and check at 24px/32px (favicon) for crispness. Regenerate favicon/PNGs/OG/watermark/plate from the new master.

## 5. Brand logo strip & logo sizing (overlap on desktop and mobile)
- Root cause: logo images are not constrained by their tile. Each logo = `<img>` in a fixed box (desktop 160×56, mobile 120×44) with `width:100%; height:100%; object-fit:contain`. Never let the SVG's intrinsic width decide.
- Optical balance: compute per-logo scale so visible ink area ≈ same for all (store `logoScale` per brand; start from aspect ratio: very wide logos smaller, compact logos larger). Check in screenshots.
- Dongfeng: use emblem + «DONGFENG» only (drop «MOTOR») so it is not huge horizontally. JAC: flat single-color white emblem + "JAC" wordmark **side by side horizontally** (no stacked badge, no outline chip). Fownix: get the official logo from MVM/Fownix official sites (mvmco.ir, fownix pages) or any high-res source and trace it to a flat white SVG; text-only is not acceptable.
- Seamless infinite loop on all widths: Embla `loop:true` needs total slide width > viewport, so render the brand list duplicated (×3) when needed; auto-scroll continuous, pauses on hover/touch, resumes. Tiles have fixed gap (16px) and never overlap.
- Apply the same fixed-box rule to logos inside CarCards and the brands page.

## 6. Mobile hero
- Primary CTA must be one line: `white-space:nowrap`, buttons share the row (`flex:1 1 0`, min-width auto), font 15px on ≤380px.
- Hero visual: replace the field photo with an official studio/press car image, background removed, floating on a red/navy glow with soft floor reflection (Tiggo 8 Pro or Monjaro, whichever press shot is best). Provisional; Sajjad may change it later.

## 7. Car photos: official press images
- Download each model's professional photo from the **brand's official website / press kit** (global or Iranian importer site): clean studio or styled shot, front 3/4 view facing left, high-res. Record URLs in `assets-source/cars/SOURCES.md`.
- Same pipeline: background removal → same canvas/scale/baseline → Alborz Khodro plate (from the new logo master, matched to plate perspective) → CSS watermark (new mark, top-left).
- Cards then sit on a consistent backdrop (subtle navy gradient + floor shadow), so all 8 look like one photo series.

## 8. Text
- Address format everywhere (data, footer, schema, hero chip): «البرز، فردیس».

## Acceptance (prove with screenshots in qa/screenshots/03c/)
- No glass flash during navigation, no halo on neighbouring cards, no overlap in logo strip at 375 and 1440, seamless logo loop, compact header shows full logo, one-line CTA on 375, wordmark beside logo on mobile.
- Lighthouse mobile `/` perf ≥ 95, a11y ≥ 95, SEO 100. Build + lint:copy pass. Commit + push. HANDOFF updated (root causes found, screenshot folder). STOP; next = Stage 04 (Medium).
