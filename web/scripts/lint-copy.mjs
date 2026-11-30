// npm run lint:copy: fails on dash separators (em dash, en dash, or " - ") in user-facing text.
// Checks string literals in src/**/*.ts and text nodes / attribute values / Persian string props in src/**/*.astro.
// Scripts, styles and code are ignored. src/pages/dev is skipped.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../src/', import.meta.url));
const EM = String.fromCharCode(0x2014), EN = String.fromCharCode(0x2013);
const bad = (s) => s.includes(EM) || s.includes(EN) || s.includes(' - ');
const FA = /[؀-ۿ]/;
const problems = [];

function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) { if (n !== 'dev') walk(p, out); } else if (/\.(astro|ts)$/.test(n)) out.push(p);
  }
  return out;
}
const report = (file, text) => { if (bad(text)) problems.push(`${relative(root, file)}: "${text.trim().slice(0, 80)}"`); };

for (const f of walk(root)) {
  const src = readFileSync(f, 'utf8');
  if (f.endsWith('.ts')) {
    const re = /'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g;
    for (const m of src.matchAll(re)) {
      const s = m[1] ?? m[2] ?? m[3];
      if (FA.test(s) || /[A-Za-z]+ [A-Za-z]/.test(s)) report(f, s);
    }
    continue;
  }
  let t = src.replace(/^---[\s\S]*?\n---/, '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<!--[\s\S]*?-->/g, '');
  for (const m of t.matchAll(/="([^"]*)"/g)) { if (FA.test(m[1])) report(f, m[1]); }
  for (const m of t.matchAll(/>([^<>{}]+)</g)) report(f, m[1]);
  const fm = src.match(/^---([\s\S]*?)\n---/);
  if (fm) for (const m of fm[1].matchAll(/'([^'\n]*)'|"([^"\n]*)"/g)) { const s = m[1] ?? m[2]; if (FA.test(s)) report(f, s); }
}
if (problems.length) { console.error('Dash separators found in user-facing copy:\n' + problems.map((p) => '  ' + p).join('\n')); process.exit(1); }
console.log('lint:copy OK');
