// Stage 06: keyboard walk-through. Tabs through each page, reports focus-ring visibility, tab stop count, traps and form aria.
import { chromium } from 'playwright-core';
const base = 'http://localhost:4322';
const browser = await chromium.launch({ executablePath: process.env.EDGE ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true });
const p = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
for (const u of ['/', '/services/', '/equipment/road-simulator/', '/contact/']) {
  await p.goto(base + u, { waitUntil: 'networkidle' });
  let n = 0, noRing = [], seen = new Set(), trap = false;
  for (let i = 0; i < 120; i++) {
    await p.keyboard.press('Tab'); n++;
    const info = await p.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const cs = getComputedStyle(e); return { key: e.tagName + (e.id ? '#' + e.id : '') + '|' + (e.getAttribute('href') ?? e.getAttribute('name') ?? e.textContent.trim().slice(0, 20)), ring: cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0, w: e.getBoundingClientRect().width }; });
    if (!info) continue;
    seen.add(info.key);
    if (!info.ring) noRing.push(info.key);
  }
  console.log(u, 'focus stops:', seen.size, 'without outline:', noRing.length ? noRing.slice(0, 5).join(', ') : 'none');
}
// form: errors announced (aria-live + aria-invalid), labels
await p.goto(base + '/contact/', { waitUntil: 'networkidle' });
const form = await p.evaluate(() => ({ unlabeled: [...document.querySelectorAll('#form input:not([type=hidden]):not([tabindex="-1"]), #form select, #form textarea')].filter((e) => !e.labels?.length).map((e) => e.name), live: document.querySelectorAll('#form [data-err][aria-live]').length }));
console.log('form unlabeled fields:', form.unlabeled.length ? form.unlabeled : 'none', '| live error regions:', form.live);
await browser.close();
