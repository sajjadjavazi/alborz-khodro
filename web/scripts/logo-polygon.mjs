// Dev helper (Stage 03c): potrace polygon vertices of the logo mask in source px (guide for the hand-built master).
import sharp from 'sharp'; import potrace from 'potrace';
const SCALE = 4;
const up = await sharp('../based-images/alborz-khodro-logo-iamge.jpg').resize({ width: 746 * SCALE, kernel: 'lanczos3' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { data, info } = up; const { width: W, height: H } = info; const mask = Buffer.alloc(W * H);
for (let i = 0; i < W * H; i++) { const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2]; mask[i] = (r > 140 && g < 110 && b < 110) ? 0 : 255; }
const sm = await sharp(mask, { raw: { width: W, height: H, channels: 1 } }).blur(+(process.env.BLUR ?? 10)).threshold(128).png().toBuffer();
const svg = await new Promise((res, rej) => potrace.trace(sm, { turdSize: 200, optTolerance: +(process.env.OPT ?? 6), alphaMax: 0, blackOnWhite: true }, (e, s) => e ? rej(e) : res(s)));
const d = svg.match(/ d="([^"]*)"/)[1];
for (const sub of d.split(/(?=M)/)) { const pts = [...sub.matchAll(/(-?[\d.]+)[ ,](-?[\d.]+)/g)].map(m => [Math.round(+m[1] / SCALE), Math.round(+m[2] / SCALE)]); console.log(pts.length, 'pts:', pts.map(p => p.join(',')).join(' ')); }
