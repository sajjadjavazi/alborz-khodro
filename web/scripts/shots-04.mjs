// Stage 04 QA: inner pages at 375 and 1440 (full page). Run against `npm run preview -- --port 4322`.
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
const base = 'http://localhost:4322', out = '../qa/screenshots/04';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.EDGE ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true });
const pages = { services: '/services/', equipment: '/equipment/', 'eq-simulator': '/equipment/road-simulator/', 'eq-desludge': '/equipment/engine-desludge/', brands: '/brands/', about: '/about/' };
for (const [w, h] of [[375, 812], [1440, 900]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 768, hasTouch: w < 768 });
  const p = await ctx.newPage();
  for (const [n, u] of Object.entries(pages)) {
    await p.goto(base + u, { waitUntil: 'networkidle' }); await p.waitForTimeout(300);
    const hs = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    console.log(w, n, 'h1:', await p.locator('h1').innerText(), hs ? 'HSCROLL' : '');
    await p.screenshot({ path: `${out}/${n}-${w}.png`, fullPage: true });
  }
  await ctx.close();
}
await browser.close();
