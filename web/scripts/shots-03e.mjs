// Stage 03e QA: hero, models carousel, brands page at 375 and 1440. Run against `npm run preview -- --port 4322`.
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
const base = 'http://localhost:4322', out = '../qa/screenshots/03e';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.EDGE ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true });
for (const [w, h, tag] of [[375, 812, '375'], [1440, 900, '1440']]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 768, hasTouch: w < 768, deviceScaleFactor: 1 });
  const p = await ctx.newPage(); await p.goto(base + '/', { waitUntil: 'networkidle' }); await p.waitForTimeout(500);
  await p.screenshot({ path: `${out}/hero-${tag}.png` });
  await p.evaluate(() => document.getElementById('models').scrollIntoView({ block: 'center' })); await p.waitForTimeout(900);
  await p.screenshot({ path: `${out}/models-${tag}-a.png` });
  await p.goto(base + '/brands/', { waitUntil: 'networkidle' }); await p.waitForTimeout(500);
  await p.screenshot({ path: `${out}/brands-${tag}.png`, fullPage: true });
  await ctx.close();
}
await browser.close();
