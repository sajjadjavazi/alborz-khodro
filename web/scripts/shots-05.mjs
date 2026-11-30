// Stage 05 QA against `npm run dev -- (user dev server on 4321)` (form mocks success in dev).
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
const base = 'http://localhost:4321', out = '../qa/screenshots/05';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.EDGE ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true });
for (const [w, h] of [[375, 812], [1440, 900]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 768, hasTouch: w < 768 });
  const p = await ctx.newPage();
  await p.goto(base + '/contact/?service=electrical&brand=geely', { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  console.log(w, 'preselect', await p.inputValue('#cf-service'), await p.inputValue('#cf-brand'), 'hscroll', await p.evaluate(() => document.documentElement.scrollWidth > innerWidth));
  await p.screenshot({ path: `${out}/contact-${w}.png`, fullPage: true });
  await p.click('[data-submit]'); await p.waitForTimeout(200);
  console.log(w, 'errors', JSON.stringify(await p.$$eval('[data-err]', (els) => els.map((e) => e.textContent))), 'focus', await p.evaluate(() => document.activeElement.id));
  await p.locator('#form').screenshot({ path: `${out}/form-errors-${w}.png` });
  await p.fill('#cf-name', 'علی رضایی'); await p.fill('#cf-phone', '۰۹۱۲۳۴۵۶۷۸۹'); await p.check('[name=consent]');
  await p.click('[data-submit]'); await p.waitForTimeout(1400);
  console.log(w, 'success visible', await p.isVisible('[data-form-success]'), 'form hidden', !(await p.isVisible('[data-contact-form]')));
  await p.locator('#form').screenshot({ path: `${out}/form-success-${w}.png` });
  for (const u of ['/faq/', '/privacy/', '/nope/']) { await p.goto(base + u, { waitUntil: 'networkidle' }); await p.screenshot({ path: `${out}${u.replace(/\//g, '-')}${w}.png`, fullPage: true }); }
  await ctx.close();
}
await browser.close();
