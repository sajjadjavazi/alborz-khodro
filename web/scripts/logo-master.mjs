// Stage 03c: clean logo master. The potrace polygon of the client's photo is only a GUIDE:
// straight edges become exact lines between hand-picked corners, curved runs are fitted with few cubic Beziers (fit-curve).
// Usage: node scripts/logo-master.mjs   (env ERR = fit tolerance in px^2, default 5)
import sharp from 'sharp';
import potrace from 'potrace';
import fitCurve from 'fit-curve';
import { optimize } from 'svgo';
import { writeFileSync } from 'node:fs';

const SRC = '../based-images/alborz-khodro-logo-iamge.jpg';
const SCALE = 4, ERR = +(process.env.ERR ?? 5);

// ---- guide polygon (source px) ----
const up = await sharp(SRC).resize({ width: 746 * SCALE, kernel: 'lanczos3' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { data, info } = up; const { width: W, height: H } = info; const mask = Buffer.alloc(W * H);
for (let i = 0; i < W * H; i++) { const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2]; mask[i] = (r > 140 && g < 110 && b < 110) ? 0 : 255; }
const sm = await sharp(mask, { raw: { width: W, height: H, channels: 1 } }).blur(10).threshold(128).png().toBuffer();
const svg = await new Promise((res, rej) => potrace.trace(sm, { turdSize: 200, optTolerance: 2, alphaMax: 0, blackOnWhite: true }, (e, s) => e ? rej(e) : res(s)));
const contours = svg.match(/ d="([^"]*)"/)[1].split(/(?=M)/).map((sub) => [...sub.matchAll(/(-?[\d.]+)[ ,](-?[\d.]+)/g)].map((m) => [+m[1] / SCALE, +m[2] / SCALE]));
contours.sort((a, b) => b.length - a.length);

// ---- corner plan: [x, y, 'L' | 'C'] = how to travel from this corner to the NEXT one (in contour order) ----
const plan = [
  [ // A + upper swoosh + feathers (guide order: left edge going down)
    [362, 33, 'L'], [67, 450, 'L'], [160, 458, 'C'], [540, 330, 'L'], [511, 345, 'C'], [548, 352, 'C'], [708, 425, 'C'],
    [276, 306, 'L'], [414, 102, 'L'], [460, 218, 'L'], [479, 191, 'C'], [571, 273, 'L'], [449, 41, 'L'],
  ],
  [ // lower swoosh
    [379, 345, 'C'], [248, 460, 'L'], [345, 462, 'C'], [662, 470, 'L'], [677, 466, 'C'],
  ],
];

const d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
const nearest = (pts, c, from = 0) => { let bi = from, bd = Infinity; for (let i = 0; i < pts.length; i++) { const d = d2(pts[i], c); if (d < bd) { bd = d; bi = i; } } return bi; };

let path = '';
const all = [];
contours.slice(0, 2).forEach((pts, ci) => {
  const corners = plan[ci];
  const idx = corners.map((c) => nearest(pts, c));
  const n = pts.length;
  path += `M${corners[0][0]} ${corners[0][1]}`;
  for (let k = 0; k < corners.length; k++) {
    const a = corners[k], b = corners[(k + 1) % corners.length];
    if (a[2] === 'L') { path += `L${b[0]} ${b[1]}`; all.push(b); continue; }
    // run of guide points between idx[k] and idx[k+1] (cyclic, in contour order)
    let i = idx[k], j = idx[(k + 1) % corners.length]; const run = [];
    for (let s = i; ; s = (s + 1) % n) { run.push(pts[s]); if (s === j) break; if (run.length > n) break; }
    run[0] = [a[0], a[1]]; run[run.length - 1] = [b[0], b[1]];
    const beziers = fitCurve(run, ERR);
    for (const [, c1, c2, p2] of beziers) { path += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`; all.push(c1, c2, p2); }
  }
  path += 'Z';
});

// tight bbox (from control points, then refined by rendering the mask)
let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
for (const [x, y] of all) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
const w = Math.ceil(x1 - x0) + 2, h = Math.ceil(y1 - y0) + 2, ox = Math.floor(x0) - 1, oy = Math.floor(y0) - 1;
const raw = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ox} ${oy} ${w} ${h}"><path fill="#E3121E" fill-rule="evenodd" d="${path}"/></svg>`;
const clean = (s, fill) => optimize(s.replace('fill="#E3121E"', `fill="${fill}"`), { multipass: true, floatPrecision: 1, plugins: ['preset-default'] }).data;
writeFileSync('src/assets/brand/logo-mark.svg', clean(raw, '#E3121E'));
writeFileSync('src/assets/brand/logo-mark-white.svg', clean(raw, 'currentColor'));
const nodes = (path.match(/[LC]/g) || []).length;
console.log('viewBox', `${ox} ${oy} ${w} ${h}`, 'segments', nodes);

// ---- check image: source | master (same scale) | overlay | 24px & 32px crispness ----
const mk = Buffer.from(raw);
const render = (size) => sharp(mk, { density: 72 * (size / w) }).resize({ width: size }).png().toBuffer();
const master400 = await sharp(mk, { density: 400 }).resize({ width: 560, height: 430, fit: 'contain', background: '#0A0B2E' }).flatten({ background: '#0A0B2E' }).png().toBuffer();
const srcCrop = await sharp(SRC).extract({ left: Math.max(0, ox), top: Math.max(0, oy), width: Math.min(746 - Math.max(0, ox), w), height: Math.min(586 - Math.max(0, oy), h) }).resize({ width: 560, height: 430, fit: 'contain', background: '#0A0B2E' }).png().toBuffer();
const overlay = await sharp(srcCrop).composite([{ input: await sharp(master400).ensureAlpha(0.5).png().toBuffer(), blend: 'difference' }]).png().toBuffer();
const small = await Promise.all([24, 32, 64].map(async (s) => sharp({ create: { width: 90, height: 90, channels: 3, background: '#0A0B2E' } }).composite([{ input: await render(s), gravity: 'center' }]).png().toBuffer()));
await sharp({ create: { width: 560 * 3 + 20 + 290, height: 430, channels: 3, background: '#555' } })
  .composite([{ input: srcCrop, left: 0, top: 0 }, { input: master400, left: 570, top: 0 }, { input: overlay, left: 1140, top: 0 }, ...small.map((b, i) => ({ input: b, left: 1710 + (i % 2) * 95, top: Math.floor(i / 2) * 95 }))])
  .png().toFile('../assets-source/logo-check-v2.png');
