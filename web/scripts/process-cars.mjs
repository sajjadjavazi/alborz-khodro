// Stage 03b: uniform car photos. flip to face left, crop to 3:2 with the car at ~90% width, cover plates with
// an Alborz Khodro dealer plate (perspective approximated by an affine map), light navy grade.
// Stages (run in this order; `npm run cars` does all three; imgly and sharp must not share a process):
//   node scripts/process-cars.mjs prep [slug...]     flip + plate cover   -> ../assets-source/cars/work/<slug>.png
//   node scripts/cutout-batch.mjs [slug...]          background removal   -> ../assets-source/cars/work/<slug>.cut.png
//   node scripts/process-cars.mjs compose [slug...]  canvas/scale/baseline -> src/assets/cars/<slug>.webp (transparent)
import sharp from 'sharp';
import { readFileSync, readdirSync } from 'node:fs';
import { mkdirSync, writeFileSync } from 'node:fs';

const OUT_W = 1600, OUT_H = 1067, WORK_W = 2400;
const mark = readFileSync('src/assets/brand/logo-mark.svg', 'utf8');
const markD = mark.match(/ d="([^"]*)"/)[1]; const [mx, my, mw, mh] = mark.match(/viewBox="([^"]*)"/)[1].split(' ').map(Number);

// car bbox as fractions of the ORIGINAL image [x0,y0,x1,y1]; flip = mirror so the car faces left.
// manual plate quads (fractions of original: TL,TR,BL,BR) for plates that are not blue.
const cars = {
  'baic-x55': { box: [.03, .12, .97, .9], flip: true, plates: [[[.76, .655], [.89, .655], [.76, .72], [.89, .72]]] },
  'chery-tiggo-8-pro': { box: [.05, .2, .96, .95], flip: true },
  'dongfeng-aeolus-ax7': { box: [.07, .2, .97, .92], flip: true, noDetect: true, plates: [[[.772, .628], [.904, .62], [.772, .728], [.904, .722]]] },
  'exeed-txl': { box: [.1, .22, .96, .93] },
  'fownix-fx': { box: [.03, .34, .96, .93], flip: true, erase: [[0.4, 0, 0.8, 0.335]], finalPlate: [[184, 690], [316, 700], [186, 748], [316, 760]] },
  'geely-monjaro': { box: [.08, .35, .97, .93], plates: [[[.146, .627], [.252, .62], [.146, .667], [.252, .662]]] },
  'haval-h6': { box: [.02, .31, .96, .97], plates: [[[.0396, .6028], [.0925, .6167], [.0404, .6517], [.0917, .672]]] },
  'jac-j7': { box: [.0, .31, 1.0, .82], plates: [[[.0196, .631], [.0658, .649], [.0258, .682], [.075, .712]]] },
};

function detectBluePlates(data, w, h) {
  const on = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) { const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2]; on[i] = (b > 95 && b > r * 1.6 && b > g * 1.12 && r < 135) ? 1 : 0; }
  const seen = new Uint8Array(w * h), found = [];
  for (let s = 0; s < w * h; s++) {
    if (!on[s] || seen[s]) continue;
    const st = [s]; seen[s] = 1; let n = 0, pts = { tl: [1e9, 0, 0], tr: [-1e9, 0, 0], bl: [1e9, 0, 0], br: [-1e9, 0, 0] }, x0 = w, x1 = 0, y0 = h, y1 = 0;
    while (st.length) {
      const p = st.pop(); n++; const x = p % w, y = (p / w) | 0;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      if (x + y < pts.tl[0]) pts.tl = [x + y, x, y];
      if (x - y > pts.tr[0]) pts.tr = [x - y, x, y];
      if (x - y < pts.bl[0]) pts.bl = [x - y, x, y];
      if (x + y > pts.br[0]) pts.br = [x + y, x, y];
      for (const q of [p - 1, p + 1, p - w, p + w]) if (q >= 0 && q < w * h && !seen[q] && on[q] && Math.abs((q % w) - x) <= 1) { seen[q] = 1; st.push(q); }
    }
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
    if (n > 250 && bw / bh > 1.05 && bw / bh < 6 && n / (bw * bh) > 0.3) found.push({ n, quad: [[pts.tl[1], pts.tl[2]], [pts.tr[1], pts.tr[2]], [pts.bl[1], pts.bl[2]], [pts.br[1], pts.br[2]]] });
  }
  return found.sort((a, b) => b.n - a.n).slice(0, 2).map((f) => f.quad);
}

function plateSvg(quad, EX) {
  // quad: TL, TR, BL, BR (px). Expand 12% around centre to hide plate edges.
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
mkdirSync('../assets-source/cars/work', { recursive: true });
if (stage === 'compose') {
  for (const f of readdirSync('../assets-source/cars/work').filter((f) => f.endsWith('.cut.png'))) {
    const slug = f.replace('.cut.png', ''); if (only.length && !only.includes(slug)) continue;
    await compose(slug, readFileSync('../assets-source/cars/work/' + f));
  }
  process.exit(0);
}
for (const f of readdirSync('../assets-source/cars').filter((f) => f.endsWith('.jpg'))) {
  const slug = f.replace('.jpg', ''); const cfg = cars[slug]; if (!cfg || (only.length && !only.includes(slug))) continue;
  let img = sharp('../assets-source/cars/' + f).rotate().resize({ width: WORK_W });
  if (cfg.flip) img = img.flop();
  const buf = await img.toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = buf.info;
  const raw = await sharp(buf.data).removeAlpha().raw().toBuffer();
  // plates (detected blue + manual), in original orientation
  // car box in the (already flipped) image; plates must sit in the lower part of it
  let [bx0, by0, bx1, by1] = cfg.box; if (cfg.flip) [bx0, bx1] = [1 - bx1, 1 - bx0];
  const inCar = (q) => { const cx = q.reduce((a, p) => a + p[0], 0) / 4 / W, cy = q.reduce((a, p) => a + p[1], 0) / 4 / H; return cx > bx0 && cx < bx1 && cy > by0 + 0.5 * (by1 - by0) && cy < by1; };
  let quads = cfg.noDetect ? [] : detectBluePlates(raw, W, H).filter(inCar);
  const EX = cfg.expand ?? [1.3, 1.32];
  for (const q of cfg.plates ?? []) { const m = cfg.flip ? [q[1], q[0], q[3], q[2]].map(([x, y]) => [1 - x, y]) : q; quads.push(m.map(([x, y]) => [x * W, y * H])); }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${quads.map((q) => plateSvg(q, EX)).join('')}</svg>`;
  let work = await sharp(buf.data).composite([{ input: Buffer.from(svg) }]).png().toBuffer();
  writeFileSync(`../assets-source/cars/work/${slug}.png`, work);
  console.log(slug, 'prep: plates', quads.length);
}

async function compose(slug, cutPng) {
  const cut = await sharp(cutPng).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { data: cd, info: ci } = cut;
  // optional per-car rectangles (fractions of the working image) to erase leftovers such as a neighbouring van
  for (const [rx0, ry0, rx1, ry1] of cars[slug].erase ?? []) {
    for (let y = Math.floor(ry0 * ci.height); y < Math.min(ci.height, Math.ceil(ry1 * ci.height)); y++) for (let x = Math.floor(rx0 * ci.width); x < Math.min(ci.width, Math.ceil(rx1 * ci.width)); x++) cd[(y * ci.width + x) * 4 + 3] = 0;
  }
  // drop stray blobs (poles, neighbouring cars): keep only alpha components >= 8% of the largest (4px grid)
  { const S = 4, gw = Math.ceil(ci.width / S), gh = Math.ceil(ci.height / S), on = new Uint8Array(gw * gh), lab = new Int32Array(gw * gh);
    for (let y = 0; y < ci.height; y++) for (let x = 0; x < ci.width; x++) if (cd[(y * ci.width + x) * 4 + 3] > 40) on[((y / S) | 0) * gw + ((x / S) | 0)] = 1;
    const sizes = [0]; let n = 0;
    for (let i = 0; i < gw * gh; i++) { if (!on[i] || lab[i]) continue; n++; let c = 0; const st = [i]; lab[i] = n; while (st.length) { const p = st.pop(); c++; const px = p % gw, py = (p / gw) | 0; for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2]]) { const nx = px + dx, ny = py + dy; if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) continue; const q = ny * gw + nx; if (on[q] && !lab[q]) { lab[q] = n; st.push(q); } } } sizes.push(c); }
    const big = Math.max(...sizes), keep = sizes.map((c) => c >= big * 0.08);
    for (let y = 0; y < ci.height; y++) for (let x = 0; x < ci.width; x++) { const l = lab[((y / S) | 0) * gw + ((x / S) | 0)]; if (!l || !keep[l]) cd[(y * ci.width + x) * 4 + 3] = 0; } }
  let ax0 = ci.width, ay0 = ci.height, ax1 = 0, ay1 = 0;
  for (let y = 0; y < ci.height; y++) for (let x = 0; x < ci.width; x++) if (cd[(y * ci.width + x) * 4 + 3] > 40) { if (x < ax0) ax0 = x; if (x > ax1) ax1 = x; if (y < ay0) ay0 = y; if (y > ay1) ay1 = y; }
  const bw = ax1 - ax0 + 1, bh = ay1 - ay0 + 1;
  const car = await sharp(cd, { raw: { width: ci.width, height: ci.height, channels: 4 } }).extract({ left: ax0, top: ay0, width: bw, height: bh }).png().toBuffer();
  const k = Math.min((OUT_W * 0.88) / bw, (OUT_H * 0.7) / bh);
  const tw = Math.round(bw * k), th = Math.round(bh * k);
  const carS = await sharp(car).resize(tw, th).modulate({ saturation: 0.96 }).png().toBuffer();
  const out = await sharp({ create: { width: OUT_W, height: OUT_H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: carS, left: Math.round((OUT_W - tw) / 2), top: Math.round(OUT_H * 0.88 - th) }, ...(cars[slug].finalPlate ? [{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${OUT_W}" height="${OUT_H}">${plateSvg(cars[slug].finalPlate, [1.12, 1.15])}</svg>`) }] : [])])
    .webp({ quality: 86, alphaQuality: 90 }).toFile(`src/assets/cars/${slug}.webp`);
  console.log(slug, 'compose', `${out.width}x${out.height}`, Math.round(out.size / 1024) + 'KB');
}
