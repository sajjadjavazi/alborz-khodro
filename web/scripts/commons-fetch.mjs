// Dev helper (Stage 02): download Commons files + metadata. Usage: node scripts/commons-fetch.mjs <outDir> <slug>=<File name> ...
import { writeFile, mkdir } from 'node:fs/promises';
const [outDir, ...pairs] = process.argv.slice(2);
const UA = 'AlborzKhodroSite/1.0 (static website build)';
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
await mkdir(outDir, { recursive: true });
const items = pairs.map(p => { const i = p.indexOf('='); return { slug: p.slice(0, i), file: p.slice(i + 1) }; });
const titles = items.map(i => 'File:' + i.file).join('|');
const getJson = async (u) => { for (let t = 0; t < 8; t++) { const r = await fetch(u, { headers: { 'User-Agent': UA } }); const txt = await r.text(); try { return JSON.parse(txt); } catch { console.log('rate-limited, waiting 30s'); await sleep(30000); } } throw new Error('api'); };
const meta = await getJson('https://commons.wikimedia.org/w/api.php?format=json&action=query&prop=imageinfo&iiprop=url|size|extmetadata&iiextmetadatafilter=LicenseShortName|Artist&titles=' + encodeURIComponent(titles));
const byTitle = {}; for (const p of Object.values(meta.query.pages)) byTitle[p.title] = p.imageinfo?.[0];
for (const it of items) {
  const info = byTitle['File:' + it.file] ?? byTitle['File:' + it.file.replace(/_/g, ' ')];
  if (!info) { console.log('MISSING', it.file); continue; }
  const ext = it.file.split('.').pop().toLowerCase();
  const url = info.url;
  let ok = false;
  for (let t = 0; t < 4 && !ok; t++) {
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (r.ok) { await writeFile(`${outDir}/${it.slug}.${ext}`, Buffer.from(await r.arrayBuffer())); ok = true; }
    else await sleep(3000 * (t + 1));
  }
  const artist = (info.extmetadata?.Artist?.value ?? '').replace(/<[^>]+>/g, '').trim();
  console.log(`${ok ? 'OK' : 'FAIL'} | ${it.slug}.${ext} | ${info.width}x${info.height} | ${info.extmetadata?.LicenseShortName?.value} | ${artist} | https://commons.wikimedia.org/wiki/File:${encodeURIComponent(it.file.replace(/ /g, '_'))}`);
  await sleep(1500);
}
