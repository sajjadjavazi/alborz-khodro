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
| fownix-fx | fownix-fx.jpg (Chery Omoda 5 = Fownix FX) | JustAnotherCarDesigner | CC0 | https://commons.wikimedia.org/wiki/File:Chery_Omoda_5_012.jpg |

## Processing (Stage 03b): `web/scripts/process-cars.mjs`
Flip to face left, crop 3:2 with the car at ~90% width, plate covered with an ALBORZ AUTO dealer plate (baked in), navy grade. Background removal (@imgly/background-removal-node) was NOT run: the package install was blocked in this session, so backgrounds are the original ones (see HANDOFF: Needs AI enhancement).
