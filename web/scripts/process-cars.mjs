// Stage 03b: uniform car photos. flip to face left, crop to 3:2 with the car at ~90% width, cover plates with
// an Alborz Khodro dealer plate (perspective approximated by an affine map), light navy grade.
// Usage: node scripts/process-cars.mjs [slug...]   (env DEBUG=1 writes plate masks)
import sharp from 'sharp';
import { readFileSync, readdirSync } from 'node:fs';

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
  'fownix-fx': { box: [.06, .36, .94, .92], expand: [1.5, 1.45] },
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

const only = process.argv.slice(2);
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
  // crop box (after flip, mirror bbox x)
  const [x0, y0, x1, y1] = [bx0, by0, bx1, by1];
  const carW = (x1 - x0) * W, cx = ((x0 + x1) / 2) * W, cy = ((y0 + y1) / 2) * H;
  let cw = Math.min(W, carW / 0.9), ch = cw * OUT_H / OUT_W;
  if (ch > H) { ch = H; cw = ch * OUT_W / OUT_H; }
  cw = Math.floor(cw); ch = Math.floor(ch);
  const left = Math.floor(Math.min(Math.max(cx - cw / 2, 0), W - cw)), top = Math.floor(Math.min(Math.max(cy - ch * 0.52, 0), H - ch));
  const out = await sharp(work).extract({ left, top, width: cw, height: ch }).resize(OUT_W, OUT_H, { fit: 'fill' })
    .modulate({ saturation: 0.92, brightness: 0.97 })
    .composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${OUT_W}" height="${OUT_H}"><rect width="100%" height="100%" fill="#0A0B2E" fill-opacity=".10"/></svg>`) }])
    .webp({ quality: 84 }).toFile(`src/assets/cars/${slug}.webp`);
  console.log(slug, 'plates:', quads.length, `${out.width}x${out.height}`, Math.round(out.size / 1024) + 'KB');
}
