# Brand logos: sources (updated Stage 03b)
All logos are **single-color SVG (`fill="currentColor"`), English wordmark only (no Chinese), tight viewBox**, produced by `web/scripts/trace-brands.mjs` (render, crop, mask, potrace, svgo) from the originals below (kept in `assets-source/logos/`, git-ignored). Rendered white on glass tiles by `BrandLogo.astro`. Trademarks belong to their owners; use is at Sajjad's responsibility (DECISIONS D5).

| slug | original | source |
|---|---|---|
| chery | chery.svg (emblem + CHERY) | https://commons.wikimedia.org/wiki/File:Chery_logo.svg |
| geely | geely.svg (wordmark) | https://commons.wikimedia.org/wiki/File:Geely_logo.svg |
| jac | jac.png: star emblem + JAC letters traced flat, side by side (no oval badge) | https://commons.wikimedia.org/wiki/File:New_Jac_motors_logo.png |
| haval | haval.svg (wordmark) | https://commons.wikimedia.org/wiki/File:Haval_2023_logo.svg |
| exeed | exeed.png, EXEED letters only (traced to vector) | https://commons.wikimedia.org/wiki/File:Exeed_logo.png |
| dongfeng | dongfeng.svg: emblem + DONGFENG only (MOTOR and Chinese removed) | https://commons.wikimedia.org/wiki/File:Dongfeng_Motor_logo.svg |
| baic | baic.png, BAIC letters only (traced) | https://commons.wikimedia.org/wiki/File:BAIC_logo_(2024).png |
| fownix | **STILL MISSING**. Tried: Wikimedia Commons (no logo; Fownix belongs to Modiran Vehicle Manufacturing, MVM), fownix.ir (geo-gated JS redirect page, no assets), mvmco.ir (unreachable), web search (nothing). Rendered as a text wordmark. Needs the file from the client or Sajjad: drop `fownix.svg` (single color) here and import in `src/data/brands.ts` | n/a |

Where the official lockup is a pure wordmark (Geely, Haval, Exeed, BAIC) there is no emblem in the lockup, so none is added.

Sizing: fixed boxes in `BrandLogo.astro` (strip 120x44 / 160x56, card 96x34 / 112x38); ink area is balanced from the aspect ratio, `logoScale` can nudge a brand.
