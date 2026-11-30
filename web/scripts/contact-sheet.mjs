import sharp from 'sharp'; import { readdirSync } from 'node:fs';
const dir = process.argv[2]; const files = readdirSync(dir).filter(f => /\.(svg|png|jpg|webp)$/.test(f));
const W = +(process.env.W ?? 420), H = +(process.env.H ?? 130), C = +(process.env.COLS ?? 2); const tiles = [];
for (let i = 0; i < files.length; i++) {
  const b = await sharp(`${dir}/${files[i]}`, { density: 150 }).resize(W - 20, H - 20, { fit: 'inside', background: '#16154A' }).flatten({ background: '#cccccc' }).png().toBuffer();
  tiles.push({ input: b, left: (i % C) * W + 10, top: Math.floor(i / C) * H + 10 });
}
await sharp({ create: { width: W * C, height: H * Math.ceil(files.length / C), channels: 3, background: '#999' } }).composite(tiles).png().toFile(process.argv[3]);
console.log(files.join(', '));
