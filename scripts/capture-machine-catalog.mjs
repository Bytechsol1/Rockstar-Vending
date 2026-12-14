import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  const page = await browser.newPage({ viewport: {width: 1920, height: 1000}, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('http://127.0.0.1:4317', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await mkdir('docs/screenshots', { recursive: true });
  const style = 'nextjs-portal { visibility: hidden !important; }';
  await page.screenshot({ path: 'docs/screenshots/machine-catalog-desktop.png', style });
  for (const image of await page.locator('img:visible').all()) {
    await image.scrollIntoViewIfNeeded();
    await image.evaluate(node => node.decode());
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: 'docs/screenshots/machine-catalog-full.png', fullPage: true, style });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: 'docs/screenshots/machine-catalog-mobile.png', style });
  await page.screenshot({ path: 'docs/screenshots/machine-catalog-mobile-full.png', fullPage: true, style });
  await page.goto('http://127.0.0.1:4317/machines/slim-wall', { waitUntil: 'networkidle' });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.screenshot({ path: 'docs/screenshots/machine-detail-desktop.png', fullPage: true, style });
  console.log(JSON.stringify({ screenshots: 5, errors }));
  if (errors.length) throw new Error('Browser errors during catalogue capture');
} finally { await browser.close(); }
