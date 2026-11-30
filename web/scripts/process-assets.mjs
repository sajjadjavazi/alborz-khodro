// Dev helper (Stage 02): optimize originals from ../assets-source into src/assets.
import sharp from 'sharp'; import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
for (const f of readdirSync('../assets-source/cars').filter(f => f.endsWith('.jpg'))) {
  const slug = f.replace('.jpg', '');
  const i = await sharp(`../assets-source/cars/${f}`).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toFile(`src/assets/cars/${slug}.webp`);
  console.log('car', slug, i.width + 'x' + i.height, Math.round(i.size / 1024) + 'KB');
}
for (const f of readdirSync('../assets-source/logos')) {
  const slug = f.replace(/\.\w+$/, '');
  if (f.endsWith('.svg')) {
    let s = readFileSync(`../assets-source/logos/${f}`, 'utf8')
      .replace(/<\?xml[^>]*\?>/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/<metadata[\s\S]*?<\/metadata>/g, '')
      .replace(/<sodipodi:namedview[\s\S]*?(\/>|<\/sodipodi:namedview>)/g, '').replace(/\s(inkscape|sodipodi):[\w-]+="[^"]*"/g, '').trim();
    if (!/viewBox=/.test(s)) console.log('WARN no viewBox', f);
    writeFileSync(`src/assets/brands/${slug}.svg`, s);
    console.log('logo svg', slug, s.length, 'bytes', (s.match(/viewBox="[^"]*"/) || [''])[0]);
  } else {
    const i = await sharp(`../assets-source/logos/${f}`).trim().resize({ width: 800, withoutEnlargement: true }).png({ compressionLevel: 9 }).toFile(`src/assets/brands/${slug}.png`);
    console.log('logo png', slug, i.width + 'x' + i.height);
  }
}
