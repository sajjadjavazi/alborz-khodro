// Visual QA: node scripts/shots.mjs <block> [baseUrl]
// Run against `npm run preview` (does not build). Output: ../qa/screenshots/03c/<block>/<page>-<state>-<w>.png (qa/ is git-ignored).
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const block = process.argv[2] ?? 'misc';
const base = process.argv[3] ?? 'http://localhost:4322';
const stage = process.env.STAGE ?? '03d';
const out = `../qa/screenshots/${stage}/${block}`;
mkdirSync(out, { recursive: true });

const pages = [['home', '/'], ['services', '/services/'], ['brands', '/brands/']];
const sizes = [{ w: 375, h: 812, mobile: true }, { w: 1440, h: 900, mobile: false }];
const edge = process.env.EDGE ?? 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const browser = await chromium.launch({ executablePath: edge, headless: true });

for (const s of sizes) {
  const ctx = await browser.newContext({ viewport: { width: s.w, height: s.h }, isMobile: s.mobile, hasTouch: s.mobile, deviceScaleFactor: s.mobile ? 2 : 1, reducedMotion: 'no-preference' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  for (const [name, path] of pages) {
    const file = (state) => `${out}/${name}-${state}-${s.w}.png`;
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    await page.screenshot({ path: file('top') });
    await page.screenshot({ path: file('full'), fullPage: true });
    await page.evaluate(() => window.scrollTo(0, 600));
    await page.waitForTimeout(500);
    await page.screenshot({ path: file('scrolled') });
    if (name === 'home') {
      for (const [id, label] of [['brand-strip', 'logos'], ['models', 'models'], ['equipment', 'equipment']]) {
        await page.evaluate((i) => document.getElementById(i)?.scrollIntoView({ block: 'center' }), id);
        await page.waitForTimeout(500);
        await page.screenshot({ path: file(label) });
      }
    }
    if (s.mobile) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.click('#menu-toggle');
      await page.waitForTimeout(600);
      await page.screenshot({ path: file('menu') });
      await page.keyboard.press('Escape');
      await page.waitForTimeout(450);
    } else {
      await page.evaluate(() => window.scrollTo(0, 0));
      const card = page.locator('.glass-hover').first();
      if (await card.count()) { await card.scrollIntoViewIfNeeded(); await card.hover(); await page.waitForTimeout(400); await page.screenshot({ path: file('hover') }); }
    }
    // mid-navigation: click a nav link and capture 150ms later
    await page.goto(base + path, { waitUntil: 'networkidle' });
    const link = s.mobile ? null : page.locator('header nav a[href="/brands/"]').first();
    if (link && path !== '/brands/') {
      await Promise.all([link.click({ noWaitAfter: true }), page.waitForTimeout(150)]);
      await page.screenshot({ path: file('midnav') });
      await page.waitForLoadState('load');
    }
  }
  if (errors.length) console.log(`page errors @${s.w}:`, errors.slice(0, 3));
  await ctx.close();
}
await browser.close();
console.log('screenshots ->', out);
