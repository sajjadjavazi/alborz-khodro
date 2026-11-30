// Dev helper (Stage 02): list Wikimedia Commons file candidates. Usage: node scripts/commons-search.mjs "q1" "q2" ... (limit via LIMIT env)
const UA = 'AlborzKhodroSite/1.0 (static website build)';
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const limit = process.env.LIMIT ?? '8';
for (const q of process.argv.slice(2)) {
  console.log('## ' + q);
  const u = 'https://commons.wikimedia.org/w/api.php?format=json&origin=*&action=query&generator=search&gsrnamespace=6&gsrlimit=' + limit + '&prop=imageinfo&iiprop=size|mime|extmetadata&iiextmetadatafilter=LicenseShortName&gsrsearch=' + encodeURIComponent(q);
  let s; for (let t = 0; t < 6; t++) { const txt = await (await fetch(u, { headers: { 'User-Agent': UA } })).text(); try { s = JSON.parse(txt); break; } catch { await sleep(30000); } }
  const pages = Object.values(s?.query?.pages ?? {}).sort((a, b) => a.index - b.index);
  for (const p of pages) { const i = p.imageinfo?.[0]; if (i) console.log(`${p.title} | ${i.width}x${i.height} | ${i.extmetadata?.LicenseShortName?.value ?? '?'}`); }
  await sleep(2500);
}
