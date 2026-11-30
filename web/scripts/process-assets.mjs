// Dev helper (Stage 02): optimize originals from ../assets-source into src/assets.
import sharp from 'sharp'; import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
for (const f of readdirSync('../assets-source/cars').filter(f => f.endsWith('.jpg'))) {
  const slug = f.replace('.jpg', '');
  const i = await sharp(`../assets-source/cars/${f}`).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toFile(`src/assets/cars/${slug}.webp`);
  console.log('car', slug, i.width + 'x' + i.height, Math.round(i.size / 1024) + 'KB');
}
// Brand logos are traced by scripts/trace-brands.mjs (white currentColor SVGs), not copied.
