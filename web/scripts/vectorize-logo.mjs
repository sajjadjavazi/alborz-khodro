// Stage 03b: vectorize the Alborz Khodro mark from the client's photo.
// Usage: node scripts/vectorize-logo.mjs  (env: THR=<blur threshold 0-255>, TURD=<turdSize>)
import sharp from 'sharp';
import potrace from 'potrace';
import { optimize } from 'svgo';
import { writeFileSync } from 'node:fs';
const src = '../based-images/alborz-khodro-logo-iamge.jpg';
const SCALE = 4, THR = +(process.env.THR ?? 128), TURD = +(process.env.TURD ?? 100);

const up = await sharp(src).resize({ width: 746 * SCALE, kernel: 'lanczos3' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { data, info } = up; const { width: W, height: H } = info;
// red mask → black (0) on white (255)
const mask = Buffer.alloc(W * H);
for (let i = 0; i < W * H; i++) {
  const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
  mask[i] = (r > 140 && g < 110 && b < 110) ? 0 : 255;
}
// smooth edges: blur + re-threshold
const smooth = await sharp(mask, { raw: { width: W, height: H, channels: 1 } }).blur(+(process.env.BLUR ?? 5)).threshold(THR).png().toBuffer();
// tight bbox
const t = await sharp(smooth).trim({ background: '#ffffff', threshold: 10 }).png().toBuffer({ resolveWithObject: true });
const padded = await sharp(t.data).extend({ top: 20, bottom: 20, left: 20, right: 20, background: '#ffffff' }).png().toBuffer();

const svgRaw = await new Promise((res, rej) => potrace.trace(padded, { turdSize: TURD, optTolerance: +(process.env.OPT ?? 0.4), alphaMax: 1, color: '#E3121E', background: 'transparent', blackOnWhite: true }, (e, s) => e ? rej(e) : res(s)));
const clean = (s, fill) => optimize(s.replace(/fill="[^"]*"/g, `fill="${fill}"`), { multipass: true, plugins: ['preset-default', 'removeDimensions'] }).data;
const red = clean(svgRaw, '#E3121E');
writeFileSync('src/assets/brand/logo-mark.svg', red);
writeFileSync('src/assets/brand/logo-mark-white.svg', clean(svgRaw, 'currentColor'));
console.log('viewBox', (red.match(/viewBox="[^"]*"/) || [])[0], 'bytes', red.length, 'paths', (red.match(/<path/g) || []).length);

// comparison: source | rendered svg (same size) on navy
const rendered = await sharp(Buffer.from(red), { density: 300 }).resize({ height: 586, width: 746, fit: 'contain', background: '#0F1038' }).flatten({ background: '#0F1038' }).png().toBuffer();
const srcPng = await sharp(src).png().toBuffer();
await sharp({ create: { width: 746 * 2 + 10, height: 586, channels: 3, background: '#888' } }).composite([{ input: srcPng, left: 0, top: 0 }, { input: rendered, left: 756, top: 0 }]).png().toFile('../assets-source/logo-check.png');
