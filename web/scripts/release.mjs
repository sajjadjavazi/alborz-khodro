// Stage 06: `npm run release` (build + audit first, see package.json) packs dist/ + DEPLOY.md into ../release/alborz-khodro-YYYYMMDD.zip
import { mkdirSync, rmSync, cpSync, copyFileSync, existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const out = resolve(root, '../release');
const d = new Date(), pad = (n) => String(n).padStart(2, '0');
const stamp = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
const zip = join(out, `alborz-khodro-${stamp}.zip`);
const stage = join(out, '_stage');

if (!existsSync(join(root, 'dist/index.html'))) throw new Error('dist/ missing: run npm run build first');
if (existsSync(join(root, 'dist/api/config.php'))) throw new Error('dist/api/config.php must never ship');
mkdirSync(out, { recursive: true });
rmSync(stage, { recursive: true, force: true }); rmSync(zip, { force: true });
cpSync(join(root, 'dist'), join(stage, 'dist'), { recursive: true });
copyFileSync(join(root, 'DEPLOY.md'), join(stage, 'DEPLOY.md'));

if (process.platform === 'win32') {
  execFileSync('powershell', ['-NoProfile', '-Command', `Compress-Archive -Path '${stage}\\*' -DestinationPath '${zip}' -Force`], { stdio: 'inherit' });
} else {
  execFileSync('zip', ['-qr', zip, '.'], { cwd: stage, stdio: 'inherit' });
}
rmSync(stage, { recursive: true, force: true });
const site = (readFileSync(join(root, 'dist/index.html'), 'utf8').match(/rel="canonical" href="(https?:\/\/[^/"]+)/) ?? [])[1];
console.log(`release: ${zip}\ncanonical host baked into this build: ${site}${/example/.test(site ?? '') ? '  (PLACEHOLDER: rebuild with SITE_URL set before the real release)' : ''}`);
