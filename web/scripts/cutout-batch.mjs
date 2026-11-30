// Dev tool (not shipped): background removal with a local ONNX model. Runs in its own process (do not mix with sharp).
import { removeBackground } from '@imgly/background-removal-node';
import { readFile, writeFile, readdir } from 'node:fs/promises';
const dir = '../assets-source/cars/work/';
const only = process.argv.slice(2);
for (const f of (await readdir(dir)).filter((f) => f.endsWith('.png') && !f.endsWith('.cut.png'))) {
  const slug = f.replace('.png', ''); if (only.length && !only.includes(slug)) continue;
  const blob = await removeBackground(new Blob([await readFile(dir + f)], { type: 'image/png' }), { model: 'medium', output: { format: 'image/png' } });
  await writeFile(dir + slug + '.cut.png', Buffer.from(await blob.arrayBuffer()));
  console.log(slug, 'cutout ok');
}
