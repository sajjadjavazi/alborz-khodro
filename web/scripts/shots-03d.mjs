// Stage 03d QA: hero CTA at 5 widths, sticky bar states, models carousel. Run against `npm run preview -- --port 4322`.
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
const base = 'http://localhost:4322', out = '../qa/screenshots/03d';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.EDGE ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true });
const mk = (w, h = 812) => browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 768, hasTouch: w < 768, deviceScaleFactor: 2 });
for (const w of [360, 375, 393, 412, 430]) {
  const ctx = await mk(w); const p = await ctx.newPage(); await p.goto(base + '/', { waitUntil: 'networkidle' }); await p.waitForTimeout(500);
  const m = await p.evaluate(() => { const r = document.querySelector('[data-sticky-target]'); const bs = [...r.querySelectorAll('a')].map((a) => a.getBoundingClientRect()); return { vw: innerWidth, bs: bs.map((b) => [Math.round(b.left), Math.round(b.right), Math.round(b.width), Math.round(b.height)]), sticky: document.getElementById('sticky-cta').dataset.visible, hscroll: document.documentElement.scrollWidth > innerWidth }; });
  console.log(w, JSON.stringify(m));
  await p.screenshot({ path: `${out}/hero-cta-${w}.png` }); await ctx.close();
}
const ctx = await mk(375); const p = await ctx.newPage(); await p.goto(base + '/', { waitUntil: 'networkidle' }); await p.waitForTimeout(400);
const vis = () => p.evaluate(() => document.getElementById('sticky-cta').dataset.visible);
console.log('top', await vis());
await p.evaluate(() => scrollTo(0, 1200)); await p.waitForTimeout(600); console.log('scrolled', await vis()); await p.screenshot({ path: `${out}/sticky-visible-375.png` });
await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(600); console.log('back top', await vis());
await p.evaluate(() => document.getElementById('models').scrollIntoView({ block: 'center' })); await p.waitForTimeout(800);
await p.screenshot({ path: `${out}/models-375-a.png` }); await p.waitForTimeout(4500); await p.screenshot({ path: `${out}/models-375-b.png`});
console.log('dots', await p.evaluate(() => [document.querySelectorAll('.embla__dot').length, document.querySelectorAll('.embla__dot.is-on').length]));
await p.goto(base + '/services/', { waitUntil: 'networkidle' }); await p.waitForTimeout(400); console.log('services top', await vis());
await p.evaluate(() => scrollTo(0, 900)); await p.waitForTimeout(600); console.log('services scrolled', await vis());
await p.goto(base + '/contact/', { waitUntil: 'networkidle' }); console.log('contact bar exists', await p.evaluate(() => !!document.getElementById('sticky-cta')));
const d = await (await mk(1440, 900)).newPage(); await d.goto(base + '/', { waitUntil: 'networkidle' });
await d.evaluate(() => document.getElementById('models').scrollIntoView({ block: 'center' })); await d.waitForTimeout(800); await d.screenshot({ path: `${out}/models-1440.png` });
await d.goto(base + '/', { waitUntil: 'networkidle' }); await d.screenshot({ path: `${out}/home-1440.png` });
await browser.close();
