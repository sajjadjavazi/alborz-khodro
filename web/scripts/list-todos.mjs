// npm run todo → prints every TODO_CLIENT marker in the source tree.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const skip = new Set(['node_modules', 'dist', '.astro', '.git']);
let count = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (skip.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!/\.(astro|ts|mjs|md|json|php|css)$/.test(name)) continue;
    readFileSync(p, 'utf8').split(/\r?\n/).forEach((line, i) => {
      if (line.includes('TODO_CLIENT')) { count++; console.log(`${relative(root, p)}:${i + 1}  ${line.trim()}`); }
    });
  }
}
walk(join(root, 'src'));
walk(join(root, 'public'));
console.log(`\n${count} TODO_CLIENT item(s).`);
