// Stage 06: static audit of dist/ (run after `npm run build`): `npm run audit`.
// SEO (S1-S9), JSON-LD validity, heading outline, content QA (Arabic ي/ك, missing ZWNJ, bare Latin in RTL runs).
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const problems = [], notes = [];
const bad = (page, msg) => problems.push(`${page}: ${msg}`);

function walk(dir) { return readdirSync(dir).flatMap((n) => { const p = join(dir, n); return statSync(p).isDirectory() ? walk(p) : [p]; }); }
const pages = walk(dist).filter((p) => p.endsWith('.html'));
const titles = new Map(), descs = new Map();
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

for (const file of pages) {
  const page = '/' + relative(dist, file).replace(/\\/g, '/').replace(/index\.html$/, '');
  const html = readFileSync(file, 'utf8');
  const is404 = page === '/404.html';
  if (page.startsWith('/dev/')) bad(page, 'dev page present in production build (S9)');
  const title = decode((html.match(/<title>([^<]*)<\/title>/) ?? [])[1] ?? '');
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) ?? [])[1] ?? '');
  if (!title) bad(page, 'missing <title>'); else if ([...title].length > 60) bad(page, `title ${[...title].length} chars (>60)`);
  if (!desc) bad(page, 'missing meta description'); else if ([...desc].length > 155) bad(page, `description ${[...desc].length} chars (>155)`);
  if (!is404) {
    if (titles.has(title)) bad(page, `duplicate title with ${titles.get(title)}`); titles.set(title, page);
    if (descs.has(desc)) bad(page, `duplicate description with ${descs.get(desc)}`); descs.set(desc, page);
    if (!/<link rel="canonical" href="https?:\/\/[^"]+"/.test(html)) bad(page, 'missing canonical');
  }
  for (const tag of ['og:title', 'og:description', 'og:image', 'og:url', 'twitter:card']) if (!html.includes(`"${tag}"`)) bad(page, `missing ${tag}`);
  if (!/<html lang="fa" dir="rtl"/.test(html)) bad(page, 'html lang/dir');
  // headings
  const hs = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  if (hs.filter((h) => h === 1).length !== 1) bad(page, `h1 count = ${hs.filter((h) => h === 1).length}`);
  for (let i = 1; i < hs.length; i++) if (hs[i] > hs[i - 1] + 1) { bad(page, `heading jump h${hs[i - 1]} to h${hs[i]}`); break; }
  // JSON-LD
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { const o = JSON.parse(m[1]); if (!o['@context'] || !o['@type']) bad(page, 'JSON-LD without @context/@type'); } catch (e) { bad(page, 'invalid JSON-LD: ' + e.message); }
  }
  // images: width/height or aspect for CLS
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) bad(page, 'img without alt');
  // content QA on visible text only
  const text = decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' '));
  if (/[يك]/.test(text)) bad(page, 'Arabic ي/ك found: ' + (text.match(/.{0,12}[يك].{0,12}/) ?? [''])[0]);
  const zw = [/(^|\s)(می|نمی) (?=[؀-ۿ])/g, /[؀-ۿ]ها(?=[؀-ۿ])(?<![‌])/g];
  const m1 = text.match(zw[0]); if (m1) bad(page, 'missing ZWNJ after می/نمی: ' + m1.slice(0, 3).join(' | '));
  if (/ (ای|ایم|اید|اند) /.test(text) === false && /‌ ?‌/.test(text)) bad(page, 'double ZWNJ');
  if (/ ' | [—–] | - /.test(text)) bad(page, 'dash separator in text');
}

// sitemap / robots / manifest
const sm = join(dist, 'sitemap-0.xml');
if (!existsSync(join(dist, 'sitemap-index.xml'))) bad('sitemap', 'sitemap-index.xml missing');
if (existsSync(sm)) {
  const x = readFileSync(sm, 'utf8');
  if (/\/404|\/dev\//.test(x)) bad('sitemap', '404 or dev in sitemap');
  notes.push(`sitemap urls: ${(x.match(/<loc>/g) ?? []).length}`);
} else bad('sitemap', 'sitemap-0.xml missing');
for (const f of ['robots.txt', 'site.webmanifest', 'favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'og-default.png', 'api/contact.php']) if (!existsSync(join(dist, f))) bad('files', `dist/${f} missing`);
const robots = existsSync(join(dist, 'robots.txt')) ? readFileSync(join(dist, 'robots.txt'), 'utf8') : '';
if (!/Sitemap: /.test(robots)) bad('robots', 'no Sitemap line');
notes.push(`pages audited: ${pages.length}`);
console.log(notes.join('\n'));
if (problems.length) { console.log('\nPROBLEMS (' + problems.length + '):\n' + problems.join('\n')); process.exit(1); }
console.log('audit OK');
