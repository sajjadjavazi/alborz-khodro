// One-off: sample median brand colors from the billboard photo and crop the logo reference (Stage 01).
import sharp from 'sharp';
const src = '../based-images/photo_3_2026-11-30_11-15-17.jpg';
const meta = await sharp(src).metadata();
console.log('size', meta.width, meta.height);
const k = meta.width / 2560;
const box = (x0, y0, x1, y1) => ({ left: Math.round(x0*k), top: Math.round(y0*k), width: Math.round((x1-x0)*k), height: Math.round((y1-y0)*k) });
async function median(name, x0, y0, x1, y1) {
  const { data } = await sharp(src).extract(box(x0, y0, x1, y1)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const ch = [[], [], []];
  for (let i = 0; i < data.length; i += 3) for (let c = 0; c < 3; c++) ch[c].push(data[i+c]);
  const m = ch.map(a => a.sort((p,q)=>p-q)[a.length>>1]);
  console.log(name, '#' + m.map(v => v.toString(16).padStart(2,'0')).join('').toUpperCase(), m);
}
await median('navy', 1300, 1900, 1700, 2000);
await median('red', 1250, 1250, 1400, 1330);
await sharp(src).extract(box(920, 1190, 1880, 1820)).png().toFile('src/assets/brand/logo-reference.png');
console.log('cropped logo-reference.png');
// Re-sampled on the logo lockup itself (the first navy box landed on a darker area).
await median('navy-lockup', 940, 1210, 1100, 1340);
await median('red-mark-leg', 1235, 1380, 1255, 1400);
await median('red-mark-right', 1480, 1270, 1500, 1290);
