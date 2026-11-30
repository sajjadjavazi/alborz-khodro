# Car photos — sources (Stage 02). All from Wikimedia Commons. Credit required for CC BY-SA (planned: credits line on /brands/ or /privacy/, see BACKLOG).
| slug | file | author | license | URL |
|---|---|---|---|---|
| chery-tiggo-8-pro | chery-tiggo-8-pro.jpg | JustAnotherCarDesigner | CC0 | https://commons.wikimedia.org/wiki/File:Chery_Tiggo_8_Pro_003.jpg |
| geely-monjaro | geely-monjaro.jpg | Milhouse35 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Geely_Monjaro.jpg |
| haval-h6 | haval-h6.jpg | Jengtingchen | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Haval_H6_III_010.jpg |
| exeed-txl | exeed-txl.jpg | Zotyefan | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Exeed_TXL_facelift_IMG001.jpg |
| dongfeng-aeolus-ax7 | dongfeng-aeolus-ax7.jpg | Jengtingchen | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Aeolus_AX7_II_001.jpg |
| baic-x55 | baic-x55.jpg | Alexander Migl | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:BAIC_X55_(3rd_generation)_DSC_8882.jpg |
| jac-j7 | jac-j7.jpg (Sehol A5, same car as JAC J7) | Zotyefan | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Sehol_A5_IMG001.jpg |
| fownix-fx | fownix-fx.jpg (Chery Omoda 5 = Fownix FX) | JustAnotherCarDesigner | CC0 | https://commons.wikimedia.org/wiki/File:Chery_Omoda_5_010.jpg |

## Processing (`npm run cars` in web/)
1. `process-cars.mjs prep`: flip to face left, cover the plate with an ALBORZ AUTO dealer plate (affine approximation of the plate perspective).
2. `cutout-batch.mjs`: background removal (@imgly/background-removal-node, local ONNX model, dev tool only, never shipped).
3. `process-cars.mjs compose`: drop stray blobs, same canvas (1600x1067), car width 88%, same baseline, transparent WebP into `web/src/assets/cars/`. Cards add the backdrop and floor shadow in CSS; the watermark mark is a CSS overlay.

**Official press images (Stage 03c request): NOT obtained.** Searches found no direct downloadable press files; Chery, Geely and Haval official galleries are JS/region gated and Fownix/MVM sites are unreachable. These Wikimedia Commons photos (credited above) remain the source. Replace by dropping press shots with the same slug into `assets-source/cars/<slug>.jpg` and running `npm run cars`.
