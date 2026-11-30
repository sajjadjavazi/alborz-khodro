# Car photos: sources (Stage 03e)
All 8 car images are professional photos **provided by Sajjad, 2026-11-30** (files in this folder, see the slug to file map in web/scripts/process-cars.mjs). Rights and trademark use are Sajjad's responsibility. The old Wikimedia files (<slug>.jpg) are kept as backup only and are NOT used.

| slug | provided file | note |
|---|---|---|
| chery-tiggo-8-pro | Tiggo-8-pro-image.avif | transparent |
| geely-monjaro | geely-monjaro-image.png | transparent |
| jac-j7 | jac-j7-image.png | transparent, smallest (canvas 742px, upscale capped 1.3x) |
| haval-h6 | haval-h6-image.webp | transparent |
| exeed-txl | exeed-txl-image.jpg | background removed locally |
| dongfeng-aeolus-ax7 | dongfeng-Aeolus AX7-image.webp | background removed locally |
| fownix-fx | fownix-fx-image.webp | transparent, mirrored to face left |
| baic-x55 | baic-x55-image.jpg | background removed locally |

## Processing (npm run cars in web/)
1. process-cars.mjs prep: mirror (fownix), cover the plate/badge with the ALBORZ AUTO dealer plate (manual quads per image).
2. cutout-batch.mjs: background removal (local ONNX, dev tool only) for files WITH a background.
3. process-cars.mjs compose: keep body only (drops baked shadows), canvas 1600x1067 (smaller same-shaped canvas when the source is small, upscale <= 1.3x), car width 82%, centred, tyres on the 84% ground line, transparent WebP into web/src/assets/cars/. Card adds backdrop and floor shadow in CSS (centre at 84%); watermark is a CSS overlay.
QA sheet: node scripts/cars-sheet.mjs (writes qa/screenshots/03e/sheet.jpg).
