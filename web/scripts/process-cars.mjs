// Stage 03e: car photos supplied by Sajjad (assets-source/cars). Explicit slug -> file map, mirror where needed,
// Alborz Khodro dealer plate over each plate/badge, background removal only for files that have a background,
// then one shared canvas: car width 82%, centred, tyres on the same ground line.
// Stages (run in this order; `npm run cars` does all three; imgly and sharp must not share a process):
//   node scripts/process-cars.mjs prep [slug...]     mirror + plate cover  -> ../assets-source/cars/work/<slug>.png (needs cutout)
//                                                                          or <slug>.cut.png (already transparent)
//   node scripts/cutout-batch.mjs [slug...]          background removal   -> ../assets-source/cars/work/<slug>.cut.png
//   node scripts/process-cars.mjs compose [slug...]  canvas/scale/ground  -> src/assets/cars/<slug>.webp (transparent)
import sharp from 'sharp';
import { readFileSync, readdirSync, unlinkSync, mkdirSync, writeFileSync } from 'node:fs';

const OUT_W = 1600, OUT_H = 1067, WORK_W = 2400;
const CAR_W = 0.82, GROUND = 0.84, MAX_H = 0.74, MAX_UPSCALE = 1.3;
const mark = readFileSync('src/assets/brand/logo-mark.svg', 'utf8');
const markD = mark.match(/ d="([^"]*)"/)[1]; const [mx, my, mw, mh] = mark.match(/viewBox="([^"]*)"/)[1].split(' ').map(Number);

// plates: quads (TL,TR,BL,BR) as fractions of the ORIGINAL image (before mirroring). alpha: file is already transparent.
const cars = {
  'chery-tiggo-8-pro': { file: 'Tiggo-8-pro-image.avif', alpha: true, plates: [[[.215, .565], [.29, .57], [.215, .635], [.29, .64]]] },
  'geely-monjaro': { file: 'geely-monjaro-image.png', alpha: true, plates: [[[.253, .59], [.307, .585], [.253, .655], [.307, .65]]] },
  'jac-j7': { file: 'jac-j7-image.png', alpha: true, plates: [[[.05, .515], [.125, .505], [.055, .585], [.125, .575]]] },
  'haval-h6': { file: 'haval-h6-image.webp', alpha: true, plates: [[[.2375, .648], [.2875, .648], [.2375, .715], [.2875, .715]]] },
  'exeed-txl': { file: 'exeed-txl-image.jpg', plates: [[[.126, .61], [.223, .61], [.126, .675], [.223, .675]]] },
  'dongfeng-aeolus-ax7': { file: 'dongfeng-Aeolus AX7-image.webp', plates: [[[.213, .57], [.297, .57], [.213, .62], [.297, .62]]] },
  'fownix-fx': { file: 'fownix-fx-image.webp', alpha: true, flip: true, plates: [[[.75, .575], [.836, .575], [.75, .64], [.836, .64]]] },
  'baic-x55': { file: 'baic-x55-image.jpg', plates: [[[.224, .526], [.30, .526], [.224, .566], [.30, .566]]] },
};

function plateSvg(quad, EX) {
  // quad: TL, TR, BL, BR (px). Expand around the centre to hide the original plate edges.
  const cx = quad.reduce((a, p) => a + p[0], 0) / 4, cy = quad.reduce((a, p) => a + p[1], 0) / 4;
  const ex = quad.map(([x, y]) => [cx + (x - cx) * EX[0], cy + (y - cy) * EX[1]]);
  const [tl, tr, bl] = ex; const PW = 440, PH = 130;
  const a = (tr[0] - tl[0]) / PW, b = (tr[1] - tl[1]) / PW, c = (bl[0] - tl[0]) / PH, d = (bl[1] - tl[1]) / PH;
  const markW = 74, markH = markW * mh / mw;
  return `<g transform="matrix(${a} ${b} ${c} ${d} ${tl[0]} ${tl[1]})">
    <rect x="0" y="0" width="${PW}" height="${PH}" rx="16" fill="#fff" stroke="#0A0B2E" stroke-width="7"/>
    <rect x="12" y="12" width="${PW - 24}" height="${PH - 24}" rx="9" fill="none" stroke="#E3121E" stroke-width="3"/>
    <g transform="translate(34 ${(PH - markH) / 2}) scale(${markW / mw}) translate(${-mx} ${-my})"><path fill="#E3121E" fill-rule="evenodd" d="${markD}"/></g>
    <text x="270" y="${PH / 2 + 17}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="46" letter-spacing="3" fill="#0A0B2E">ALBORZ</text>
    <text x="270" y="${PH / 2 + 47}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="25" letter-spacing="9" fill="#E3121E">AUTO</text></g>`;
}

const [stage = 'prep', ...only] = process.argv.slice(2);
const WORK = '../assets-source/cars/work/';
mkdirSync(WORK, { recursive: true });
if (stage === 'compose') {
  for (const f of readdirSync(WORK).filter((f) => f.endsWith('.cut.png'))) {
    const slug = f.replace('.cut.png', ''); if (!cars[slug] || (only.length && !only.includes(slug))) continue;
    await compose(slug, readFileSync(WORK + f));
  }
  process.exit(0);
}
for (const [slug, cfg] of Object.entries(cars)) {
  if (only.length && !only.includes(slug)) continue;
  for (const ext of ['.png', '.cut.png']) { try { unlinkSync(WORK + slug + ext); } catch {} }
  let img = sharp('../assets-source/cars/' + cfg.file).rotate();
  const meta = await img.metadata();
  if (meta.width > WORK_W) img = img.resize({ width: WORK_W });
  if (cfg.flip) img = img.flop();
  const buf = await img.ensureAlpha().png().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = buf.info;
  const quads = cfg.plates.map((q) => { const m = cfg.flip ? [q[1], q[0], q[3], q[2]].map(([x, y]) => [1 - x, y]) : q; return m.map(([x, y]) => [x * W, y * H]); });
  const EX = cfg.expand ?? [1.3, 1.32];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${quads.map((q) => plateSvg(q, EX)).join('')}</svg>`;
  const work = await sharp(buf.data).composite([{ input: Buffer.from(svg) }]).png().toBuffer();
  writeFileSync(WORK + slug + (cfg.alpha ? '.cut.png' : '.png'), work);
  console.log(slug, 'prep', `${W}x${H}`, cfg.alpha ? '(transparent, no cutout)' : '(needs cutout)', cfg.flip ? 'mirrored' : '');
}

async function compose(slug, cutPng) {
  const cut = await sharp(cutPng).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { data: cd, info: ci } = cut;
  // Opaque body mask (alpha > 200 drops soft baked shadows). Keep only the largest blob (poles, neighbours),
  // then keep every pixel within ~4px of it so antialiased edges survive but floor shadows disappear.
  const S = 4, gw = Math.ceil(ci.width / S), gh = Math.ceil(ci.height / S), on = new Uint8Array(gw * gh), lab = new Int32Array(gw * gh);
  for (let y = 0; y < ci.height; y++) for (let x = 0; x < ci.width; x++) if (cd[(y * ci.width + x) * 4 + 3] > 200) on[((y / S) | 0) * gw + ((x / S) | 0)] = 1;
  const sizes = [0]; let n = 0;
  for (let i = 0; i < gw * gh; i++) { if (!on[i] || lab[i]) continue; n++; let c = 0; const st = [i]; lab[i] = n; while (st.length) { const p = st.pop(); c++; const px = p % gw, py = (p / gw) | 0; for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2]]) { const nx = px + dx, ny = py + dy; if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) continue; const q = ny * gw + nx; if (on[q] && !lab[q]) { lab[q] = n; st.push(q); } } } sizes.push(c); }
  const big = Math.max(...sizes), keep = new Uint8Array(gw * gh);
  for (let i = 0; i < gw * gh; i++) if (lab[i] && sizes[lab[i]] >= big * 0.08) keep[i] = 1;
  // pixel-level body mask, 3px dilation (soft edges stay, floor shadows go), then fill interior holes
  const N = ci.width * ci.height, M = new Uint8Array(N);
  for (let y = 0; y < ci.height; y++) for (let x = 0; x < ci.width; x++) if (cd[(y * ci.width + x) * 4 + 3] > 200 && keep[((y / S) | 0) * gw + ((x / S) | 0)]) M[y * ci.width + x] = 1;
  const dil = (src, r) => { const t = new Uint8Array(N), o = new Uint8Array(N), w = ci.width, h = ci.height;
    for (let y = 0; y < h; y++) { let last = -1e9; for (let x = 0; x < w; x++) { if (src[y * w + x]) last = x; if (x - last <= r) t[y * w + x] = 1; } last = 1e9; for (let x = w - 1; x >= 0; x--) { if (src[y * w + x]) last = x; if (last - x <= r) t[y * w + x] = 1; } }
    for (let x = 0; x < w; x++) { let last = -1e9; for (let y = 0; y < h; y++) { if (t[y * w + x]) last = y; if (y - last <= r) o[y * w + x] = 1; } last = 1e9; for (let y = h - 1; y >= 0; y--) { if (t[y * w + x]) last = y; if (last - y <= r) o[y * w + x] = 1; } }
    return o; };
  const D = dil(M, 3);
  const outside = new Uint8Array(N), q = new Int32Array(N); let qh = 0, qt = 0;
  const push = (i) => { if (!D[i] && !outside[i]) { outside[i] = 1; q[qt++] = i; } };
  for (let x = 0; x < ci.width; x++) { push(x); push((ci.height - 1) * ci.width + x); }
  for (let y = 0; y < ci.height; y++) { push(y * ci.width); push(y * ci.width + ci.width - 1); }
  while (qh < qt) { const i = q[qh++], x = i % ci.width, y = (i / ci.width) | 0; if (x > 0) push(i - 1); if (x < ci.width - 1) push(i + 1); if (y > 0) push(i - ci.width); if (y < ci.height - 1) push(i + ci.width); }
  let ax0 = ci.width, ay0 = ci.height, ax1 = 0, ay1 = 0;
  for (let y = 0; y < ci.height; y++) for (let x = 0; x < ci.width; x++) {
    const p = y * ci.width + x, i = p * 4 + 3;
    if (outside[p]) { cd[i] = 0; continue; }
    if (!D[p]) cd[i] = 255; // interior hole (e.g. glass the cutout left transparent)
    if (M[p]) { if (x < ax0) ax0 = x; if (x > ax1) ax1 = x; if (y < ay0) ay0 = y; if (y > ay1) ay1 = y; }
  }
  const bodyW = ax1 - ax0 + 1, bodyH = ay1 - ay0 + 1;
  const pad = 6; ax0 = Math.max(0, ax0 - pad); ay0 = Math.max(0, ay0 - pad); ax1 = Math.min(ci.width - 1, ax1 + pad); ay1 = Math.min(ci.height - 1, ay1 + pad);
  const bw = ax1 - ax0 + 1, bh = ay1 - ay0 + 1;
  const car = await sharp(cd, { raw: { width: ci.width, height: ci.height, channels: 4 } }).extract({ left: ax0, top: ay0, width: bw, height: bh }).png().toBuffer();
  // canvas scale: never upscale the source more than MAX_UPSCALE (small files get a smaller, same-shaped canvas)
  const scale = Math.min(1, (MAX_UPSCALE * bodyW) / (OUT_W * CAR_W));
  const W = Math.round(OUT_W * scale), H = Math.round(OUT_H * scale);
  const k = Math.min((W * CAR_W) / bodyW, (H * MAX_H) / bodyH);
  const tw = Math.round(bw * k), th = Math.round(bh * k);
  const carS = await sharp(car).resize(tw, th, { kernel: 'lanczos3' }).png().toBuffer();
  // bottom of the opaque body (tyres) sits on GROUND; body is centred
  const left = Math.round((W - tw) / 2), top = Math.round(H * GROUND - (th - pad * k));
  const out = await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: carS, left, top }]).webp({ quality: 86, alphaQuality: 90 }).toFile(`src/assets/cars/${slug}.webp`);
  console.log(slug, 'compose', `${out.width}x${out.height}`, `carW ${Math.round((100 * bodyW * k) / W)}%`, `upscale ${(k).toFixed(2)}x`, Math.round(out.size / 1024) + 'KB');
}
