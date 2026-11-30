# Stage 03e — Car photos from Sajjad's files   · Effort: Medium
Read: CLAUDE.md, handoff/HANDOFF.md, this file. Screenshots → `qa/screenshots/03e/`.

Sajjad downloaded professional photos himself. They are now the **only source** for car images (old Wikimedia files stay in the folder only as backup; do not use them).

| slug | file in `assets-source/cars/` | size / note |
|---|---|---|
| chery-tiggo-8-pro | `Tiggo-8-pro-image.avif` | 1023×419, transparent |
| geely-monjaro | `geely-monjaro-image.png` | 1500×535, transparent |
| jac-j7 | `jac-j7-image.png` | 500×341, transparent (smallest: don't upscale beyond 1.3×) |
| haval-h6 | `haval-h6-image.webp` | 1534×720, transparent |
| exeed-txl | `exeed-txl-image.jpg` | 811×608, has background |
| dongfeng-aeolus-ax7 | `dongfeng-Aeolus AX7-image.webp` (filename has a space) | 1200×800, has background |
| fownix-fx | `fownix-fx-image.webp` | 700×500, transparent, **faces right → mirror horizontally** so it faces left like the others |
| baic-x55 | `baic-x55-image.jpg` | 1600×1600, has background |

## Tasks
1. Update the car pipeline (`npm run cars`) to read these files via an explicit slug→file map (handle avif/png/webp/jpg and the space in the name). Mirror `fownix-fx` (sharp `.flop()`), but if the plate/badge has readable text after mirroring it will be covered by our plate anyway.
2. Background: transparent files → use as is. Files with background (exeed, dongfeng, baic) → remove background with the existing local tool; check edges in screenshots (no halos, no leftover floor). If a cutout is poor, keep the photo but place it on the same card backdrop with a soft vignette so it still matches.
3. **Uniform framing**: trim transparent margins, then place every car on the same canvas (e.g. 1600×900, transparent): car bounding box width = 82% of canvas, horizontally **centred**, all cars on the same ground line (bottom of tyres at 84% height), soft identical floor shadow under each. Normalise apparent size so a sedan (J7) doesn't look tiny next to SUVs: scale by bounding-box width, not height.
4. Alborz Khodro plate on each (new logo master), matched to plate position/perspective of each image; watermark stays CSS (top-left).
5. Output optimized AVIF/WebP to `web/src/assets/cars/`, update `assets-source/cars/SOURCES.md` ("provided by Sajjad, 2026-11-30").
6. Hero car: use the best-looking result (Monjaro or Tiggo 8 Pro).

## Acceptance
Screenshots of models carousel (375 + 1440), brands page cards and hero: all 8 cars centred, same visual size, same ground line, all facing left, plates covered, no halos. Build passes. Commit + push. HANDOFF updated. STOP; next = Stage 04 (Medium).
