// Post-build step for the GitHub Pages preview only.
// The site uses root-relative URLs ("/services/", "/_astro/x.css", "/fonts/x.woff2").
// GitHub Pages serves it under "/<repo>/", so prefix every root-relative URL in the output,
// and add noindex so the temporary preview is never indexed by search engines.
// Usage: node scripts/pages-base.mjs dist /alborz-khodro
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const [dir = 'dist', baseArg = ''] = process.argv.slice(2);
const base = '/' + baseArg.replace(/^\/+|\/+$/g, ''); // "/alborz-khodro"
if (base === '/') { console.log('pages-base: no base given, nothing to do'); process.exit(0); }
const b = base.slice(1); // "alborz-khodro"

const exts = new Set(['.html', '.css', '.js', '.mjs', '.xml', '.webmanifest', '.json', '.txt']);

async function* walk(d) {
  for (const e of await readdir(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (exts.has(extname(e.name))) yield p;
  }
}

// "/x" but not "//x" (protocol-relative) and not already "/alborz-khodro/"
const notOurs = `(?!/|${b}/|${b}["'\\s)>])`;
const rules = [
  // attributes: href="/..." src="/..." action="/..." content="/..." poster= data-*=
  [new RegExp(`((?:href|src|action|poster|content|data-[\\w-]+)=["'])/${notOurs}`, 'g'), `$1${base}/`],
  // css url(/...)
  [new RegExp(`url\\((["']?)/${notOurs}`, 'g'), `url($1${base}/`],
  // JS/JSON string literals pointing at built assets or site routes
  [new RegExp(`(["'\`])/(_astro|fonts|api|images)/`, 'g'), `$1${base}/$2/`],
  // manifest / json "start_url":"/" , "src":"/icon..."
  [new RegExp(`("(?:start_url|scope|src|url)"\\s*:\\s*")/${notOurs}`, 'g'), `$1${base}/`],
];

function fixSrcset(s) {
  return s.replace(/srcset=(["'])([^"']*)\1/g, (_, q, list) =>
    `srcset=${q}${list.split(',').map((c) => c.replace(/^(\s*)\/(?!\/)/, (m, sp) => (c.trim().startsWith(base + '/') ? m : `${sp}${base}/`))).join(',')}${q}`);
}

let n = 0;
for await (const file of walk(dir)) {
  let s = await readFile(file, 'utf8');
  const before = s;
  for (const [re, rep] of rules) s = s.replace(re, rep);
  if (extname(file) === '.html') {
    s = fixSrcset(s);
    if (!s.includes('name="robots"')) s = s.replace('<head>', '<head><meta name="robots" content="noindex, nofollow">');
    else s = s.replace(/<meta name="robots" content="[^"]*"/, '<meta name="robots" content="noindex, nofollow"');
  }
  if (file.endsWith('robots.txt')) s = 'User-agent: *\nDisallow: /\n';
  if (s !== before) { await writeFile(file, s); n++; }
}
console.log(`pages-base: rewrote ${n} files for base ${base}`);
