// Stage 03b: derive favicon, PNG icons, logo-full.svg and OG image from logo-mark.svg
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
const mark = readFileSync('src/assets/brand/logo-mark.svg', 'utf8');
const vb = mark.match(/viewBox="([^"]*)"/)[1].split(' ').map(Number);
const d = mark.match(/ d="([^"]*)"/)[1];
const [vx, vy, vw, vh] = vb;
const inner = `<path fill="#E3121E" fill-rule="evenodd" d="${d}"/>`;

writeFileSync('public/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}">${inner}</svg>`);

// full lockup: mark + wordmark (system fonts as fallback; the site uses Logo.astro with live text)
const W = 1000, markW = 560, markH = markW * vh / vw;
writeFileSync('src/assets/brand/logo-full.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${Math.round(markH + 330)}" role="img" aria-label="البرز خودرو ALBORZ AUTO">
<g transform="translate(${(W - markW) / 2} 0) scale(${markW / vw}) translate(${-vx} ${-vy})">${inner}</g>
<text x="${W / 2}" y="${markH + 170}" text-anchor="middle" fill="#fff" font-family="Estedad,Vazirmatn,Tahoma,sans-serif" font-size="170" font-weight="800">البرز خودرو</text>
<text x="${W / 2}" y="${markH + 300}" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="90" font-weight="700" letter-spacing="30">ALBORZ AUTO</text></svg>`);

const icon = async (size, bg, file, padRatio = 0.18) => {
  const inside = Math.round(size * (1 - padRatio * 2));
  const m = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}">${inner}</svg>`), { density: 400 }).resize({ width: inside, height: inside, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: bg } }).composite([{ input: m, gravity: 'center' }]).png().toFile(file);
};
await icon(32, { r: 10, g: 11, b: 46, alpha: 1 }, 'public/favicon-32.png', 0.1);
await icon(180, { r: 10, g: 11, b: 46, alpha: 1 }, 'public/apple-touch-icon.png');
await icon(512, { r: 10, g: 11, b: 46, alpha: 1 }, 'public/icon-512.png');

const mw = 380, mh = Math.round(mw * vh / vw);
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><radialGradient id="g" cx="75%" cy="40%" r="60%"><stop offset="0" stop-color="#E3121E" stop-opacity=".35"/><stop offset="1" stop-color="#E3121E" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="630" fill="#0A0B2E"/><rect width="1200" height="630" fill="url(#g)"/><g transform="translate(110 130) scale(${mw / vw}) translate(${-vx} ${-vy})">${inner}</g><text x="110" y="${130 + mh + 120}" fill="#fff" font-size="100" font-weight="800" font-family="Arial,sans-serif" letter-spacing="14">ALBORZ AUTO</text><text x="110" y="${130 + mh + 190}" fill="#A9ADC8" font-size="36" font-family="Arial,sans-serif">Chinese car specialist workshop, Fardis</text></svg>`;
await sharp(Buffer.from(og)).png().toFile('public/og-default.png');
console.log('brand assets built');
