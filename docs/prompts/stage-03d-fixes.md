# Stage 03d — Small polish (before Stage 04)   · Effort: Medium
Read: CLAUDE.md, handoff/HANDOFF.md, this file. Sajjad approves Stage 03c overall. Fownix text logo is approved as is (close that open question). Keep QA screenshots in `qa/screenshots/03d/`.

## 1. Hero CTA row (mobile)
Buttons are not centred: on most phones «تماس» touches the left edge and both are too wide. Make the row centred with equal side margins (same container padding as the H1), `justify-content:center`, gap 12px, buttons sized to content with comfortable padding (height 52px, min-width ~140px, «درخواست مشاوره» max ~60% of row). Verify at 360, 375, 393, 412, 430 widths (screenshots of each).

## 2. Sticky CTA bar: show only when hero CTAs are off-screen
- On `/`: hidden while the hero CTA row is visible; when it leaves the viewport (IntersectionObserver on the CTA row, `rootMargin` so it triggers just as they disappear), the bar slides up + fades in (250ms, `cubic-bezier(.22,1,.36,1)`, transform/opacity only); hides again when scrolling back up to the hero.
- Other pages: bar visible after the page's own H1/hero area leaves the viewport (same mechanism with the page hero). Still hidden on `/contact/`.
- Reserve bottom padding only while the bar is visible (no content hidden under it). Respect reduced motion (no slide, just show/hide).

## 3. Models carousel («خودروی شما را می‌شناسیم»)
- Show that it is a carousel: on mobile slide width ≈ 80% with `align:'center'` so neighbour cards peek on both sides; neighbours slightly dimmed/scaled (opacity .55, scale .94) with a smooth transition as they become active. Desktop: 3–4 cards visible.
- Autoplay: Embla Autoplay, 3.5s delay, loop, pauses on touch/hover/focus and resumes after 5s idle, stops under reduced motion. Add small dot indicators below (glass pills, active one red & wider).

## 4. Car photos: professional source images (the self-made cutouts are not good enough)
The current Wikimedia street photos + local background removal look amateur. Replace with professional press/studio images, tried in this order, until each model has one:
1. Brand official/global/press sites (already tried; skip if blocked).
2. **Iranian official importer / assembler pages** (reachable from Iran): e.g. mvmco.ir (Chery/Fownix models), the official importers of Geely, Haval, JAC (Kerman Motor), Dongfeng, BAIC, Exeed in Iran.
3. **Iranian car media with press photos**: zoomit.ir product pages, khodro45.com, bama.ir reviews, hamrah-mechanic mag.
4. **International press-photo galleries**: netcarshow.com, carsized/caranddriver/autohome press galleries, manufacturer media sites mirrored on news articles.
Criteria: studio/clean background or clean outdoor press shot, front 3/4 facing left, ≥1600px, no watermark, current generation (Iran-market styling). Prefer images that already have a white/neutral studio background (much cleaner cutout).
If after a reasonable attempt (max ~15 min total) a model still has no good image: **stop searching**, keep the current one, and list it in HANDOFF under "Sajjad: please download" with the exact filename (`assets-source/cars/<slug>.jpg`) and 2 suggested source URLs you found but could not download. Then `npm run cars` processes whatever is in the folder.
Pipeline stays: cutout → same canvas/scale/baseline → Alborz Khodro plate → CSS watermark.

## Acceptance
Screenshots prove: centred hero buttons at 5 widths; sticky bar hidden at top of `/` and visible after scrolling; peeking + autoplaying models carousel with dots. Build + lint:copy pass, Lighthouse perf ≥ 95. Commit + push, HANDOFF updated. STOP; next = Stage 04 (Medium).
