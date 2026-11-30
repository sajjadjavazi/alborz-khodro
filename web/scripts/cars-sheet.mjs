// QA contact sheet of src/assets/cars on the card backdrop, with the ground line and 82% width guides.
import sharp from 'sharp'; import { readdirSync } from 'node:fs';
const fs = readdirSync('src/assets/cars').filter((f) => f.endsWith('.webp')); const T = [];
for (const [i, f] of fs.entries()) {
  const b = await sharp('src/assets/cars/' + f).resize(800, 533).png().toBuffer();
  const g = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="533"><rect width="800" height="533" fill="#14153f"/><line x1="0" x2="800" y1="${533*.84}" y2="${533*.84}" stroke="#0f0" stroke-width="1"/><line x1="${400-328}" x2="${400-328}" y1="0" y2="533" stroke="#0f0"/><line x1="${400+328}" x2="${400+328}" y1="0" y2="533" stroke="#0f0"/><text x="8" y="20" fill="#fff" font-size="16">${f}</text></svg>`;
  T.push({ input: Buffer.from(g), left: (i % 2) * 800, top: ((i / 2) | 0) * 533 }, { input: b, left: (i % 2) * 800, top: ((i / 2) | 0) * 533 });
}
await sharp({ create: { width: 1600, height: 2132, channels: 3, background: '#000' } }).composite(T).jpeg({ quality: 85 }).toFile('../qa/screenshots/03e/sheet.jpg');
