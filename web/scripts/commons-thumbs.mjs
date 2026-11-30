// Dev helper: download 500px thumbs of Commons files for review. Usage: node scripts/commons-thumbs.mjs <outDir> "File name.jpg" ...
import { writeFile, mkdir } from 'node:fs/promises';
const [out, ...files] = process.argv.slice(2); await mkdir(out, { recursive: true });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
for (const f of files) {
  for (let t = 0; t < 5; t++) {
    const r = await fetch('https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(f.replace(/ /g, '_')) + '?width=500', { headers: { 'User-Agent': 'AlborzKhodroSite/1.0 (static website build)' } });
    if (r.ok) { await writeFile(`${out}/${f.replace(/[^\w.-]+/g, '_')}`, Buffer.from(await r.arrayBuffer())); break; }
    await sleep(5000 * (t + 1));
  }
  await sleep(1200);
}
