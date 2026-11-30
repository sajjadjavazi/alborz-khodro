// Dev helper: contact sheet of car originals with a 10% grid (to pick crop boxes / flips).
import sharp from 'sharp'; import { readdirSync } from 'node:fs';
const files = readdirSync('../assets-source/cars').filter(f => f.endsWith('.jpg')).sort();
const W = 540, H = 405, tiles = [];
for (let i = 0; i < files.length; i++) {
  let lines = '';
  for (let k = 1; k < 10; k++) lines += `<line x1="${k * W / 10}" y1="0" x2="${k * W / 10}" y2="${H}" stroke="#0f0" stroke-opacity=".5"/><line x1="0" y1="${k * H / 10}" x2="${W}" y2="${k * H / 10}" stroke="#0f0" stroke-opacity=".5"/><text x="${k * W / 10 + 2}" y="12" fill="#ff0" font-size="11">${k}</text><text x="2" y="${k * H / 10 - 2}" fill="#ff0" font-size="11">${k}</text>`;
  const img = await sharp('../assets-source/cars/' + files[i]).resize(W, H, { fit: 'fill' }).composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${lines}<text x="${W - 4}" y="${H - 6}" text-anchor="end" fill="#fff" font-size="14" stroke="#000" stroke-width=".5">${files[i]}</text></svg>`) }]).jpeg().toBuffer();
  tiles.push({ input: img, left: (i % 2) * (W + 6), top: Math.floor(i / 2) * (H + 6) });
}
await sharp({ create: { width: W * 2 + 6, height: (H + 6) * Math.ceil(files.length / 2), channels: 3, background: '#333' } }).composite(tiles).jpeg({ quality: 85 }).toFile(process.argv[2]);
console.log(files.join(' '));
