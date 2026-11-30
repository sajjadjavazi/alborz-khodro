// Stage 03b: turn source logos into single-color (currentColor) tight-viewBox SVGs via potrace.
// Usage: node scripts/trace-brands.mjs [slug...]
import sharp from 'sharp';
import potrace from 'potrace';
import { optimize } from 'svgo';
import { writeFileSync, existsSync } from 'node:fs';

const L = '../assets-source/logos/';
const H = 700; // working height
// pieces: [{ src, crop:[x0,y0,x1,y1] fractions, mode: 'alpha'|'alpha-dark' }]; composed left→right with gap = 0.25 × height of tallest piece
const cfg = {
  chery: { pieces: [{ src: 'chery.svg', crop: [0, 0, 1, 1] }] },
  geely: { pieces: [{ src: 'geely.svg', crop: [0, 0, 1, 1] }] },
  haval: { pieces: [{ src: 'haval.svg', crop: [0, 0, 1, 1] }] },
  exeed: { pieces: [{ src: 'exeed.png', crop: [0, 0, +(process.env.EXEED_X ?? 0.74), 1] }] },
  baic: { pieces: [{ src: 'baic.png', crop: [0, 0, +(process.env.BAIC_X ?? 0.45), 1] }] },
  // JAC: star emblem (top) + JAC letters (bright letters inside the oval badge), side by side
  jac: { pieces: [{ src: 'jac.png', crop: [0, 0, 1, +(process.env.JAC_Y ?? 0.42)], mode: 'alpha-dark' }, { src: 'jac.png', crop: [0.2, 0.52, 0.8, 0.72], mode: 'alpha-light', lightMin: +(process.env.JAC_L ?? 150), scaleTo: 0.4 }] },
  dongfeng: { pieces: [{ src: 'dongfeng.svg', crop: [0, 0, 0.27, 1] }, { src: 'dongfeng.svg', crop: [0.3, 0.73, +(process.env.DF_X ?? 0.71), 1], scaleTo: 0.4 }] },
};

async function maskOf(p) {
  const meta = await sharp(L + p.src, { density: 300 }).metadata();
  const w = Math.round(H * meta.width / meta.height);
  const { data, info } = await sharp(L + p.src, { density: 600 }).resize({ height: H, width: w, fit: 'fill' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const [fx0, fy0, fx1, fy1] = p.crop;
  const x0 = Math.floor(fx0 * info.width), x1 = Math.ceil(fx1 * info.width), y0 = Math.floor(fy0 * info.height), y1 = Math.ceil(fy1 * info.height);
  const cw = x1 - x0, ch = y1 - y0; const out = Buffer.alloc(cw * ch, 255);
  for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
    const i = ((y + y0) * info.width + (x + x0)) * 4; const a = data[i + 3];
    let on = a > 128;
    const lum = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
    if (on && p.mode === 'alpha-dark') on = lum < 150;
    if (on && p.mode === 'alpha-light') on = lum >= (p.lightMin ?? 150);
    if (on) out[y * cw + x] = 0;
  }
  const trimmed = await sharp(out, { raw: { width: cw, height: ch, channels: 1 } }).trim({ background: '#ffffff', threshold: 5 }).png().toBuffer({ resolveWithObject: true });
  return trimmed;
}
const trace = (buf) => new Promise((res, rej) => potrace.trace(buf, { turdSize: 6, optTolerance: 0.3, alphaMax: 1, blackOnWhite: true }, (e, s) => e ? rej(e) : res(s)));

const only = process.argv.slice(2);
for (const [slug, c] of Object.entries(cfg)) {
  if (only.length && !only.includes(slug)) continue;
  const parts = [];
  for (const p of c.pieces) {
    const m = await maskOf(p);
    const svg = await trace(m.data);
    const d = [...svg.matchAll(/ d="([^"]*)"/g)].map((x) => x[1]).join(' ');
    parts.push({ d, w: m.info.width, h: m.info.height, scaleTo: p.scaleTo });
  }
  const tall = Math.max(...parts.map((p) => p.scaleTo ? 0 : p.h), 1);
  let x = 0; const gap = tall * 0.25; let total = 0, maxH = 0; const g = [];
  for (const p of parts) {
    const s = p.scaleTo ? (tall * p.scaleTo) / p.h : 1; const w = p.w * s, h = p.h * s;
    g.push({ x, y: 0, s, h, d: p.d }); x += w + gap; total = x - gap; maxH = Math.max(maxH, h);
  }
  const body = g.map((p) => `<path transform="translate(${p.x.toFixed(1)} ${((maxH - p.h) / 2).toFixed(1)}) scale(${p.s.toFixed(4)})" d="${p.d}"/>`).join('');
  const raw = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.round(total)} ${Math.round(maxH)}" fill="currentColor" fill-rule="evenodd">${body}</svg>`;
  const out = optimize(raw, { multipass: true, plugins: ['preset-default'] }).data;
  writeFileSync(`src/assets/brands/${slug}.svg`, out);
  console.log(slug, `${Math.round(total)}x${Math.round(maxH)}`, out.length, 'bytes');
}
