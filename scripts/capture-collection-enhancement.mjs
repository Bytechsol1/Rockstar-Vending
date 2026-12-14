import { chromium, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('http://127.0.0.1:4317', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.hero-photo img').evaluate(node => node.decode());
  await mkdir('docs/screenshots', { recursive: true });
  const style = 'nextjs-portal { visibility: hidden !important; }';
  await page.screenshot({ path: 'docs/screenshots/hero-tight-desktop.png', style, caret: 'initial' });
  const layout = await page.evaluate(() => {
    const rect = selector => {
      const node = document.querySelector(selector);
      const box = node.getBoundingClientRect();
      return { top: box.top, width: box.width, height: box.height };
    };
    return {
      hero: rect('.reference-hero'),
      photo: rect('.hero-photo img'),
      featureStrips: document.querySelectorAll('.equipment-highlights').length,
      collection: rect('.collection-header'),
      filters: rect('.catalog-toolbar'),
      grid: rect('.machine-grid'),
      heroImage: document.querySelector('.hero-photo img').getAttribute('src'),
    };
  });
  await page.getByRole('link', { name: 'View Equipment', exact: true }).click();
  await expect(page).toHaveURL(/#equipment-grid$/);
  const gridTop = await page.locator('#equipment-grid').evaluate(node => node.getBoundingClientRect().top);
  if (gridTop < 90 || gridTop > 150) throw new Error('Equipment anchor is obscured or failed to scroll');
  for (const width of [1024, 768]) {
    await page.setViewportSize({ width, height: 1100 });
    await page.goto('http://127.0.0.1:4317', { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.hero-photo img').evaluate(node => node.decode());
    await page.locator('.reference-hero').screenshot({ path: `docs/screenshots/hero-tight-${width}.png`, style, caret: 'initial' });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://127.0.0.1:4317', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'docs/screenshots/hero-tight-mobile.png', style, caret: 'initial' });
  await page.locator('.hero-photo').screenshot({ path: 'docs/screenshots/hero-tight-photo-mobile.png', style, caret: 'initial' });
  const mobilePhoto = await page.locator('.hero-photo img').evaluate(node => ({ width: node.width, height: node.height }));
  await page.locator('.collection-header').scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollTo(0, document.querySelector('.collection-header').getBoundingClientRect().top + window.scrollY - 100));
  await page.screenshot({ path: 'docs/screenshots/collection-transition-mobile.png', style, caret: 'initial' });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('http://127.0.0.1:4317', { waitUntil: 'networkidle' });
  await page.locator('.collection-header').scrollIntoViewIfNeeded();
  await expect(page.locator('.collection-header .reveal')).toHaveAttribute('data-reveal', 'visible');
  const noScriptContext = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  const noScriptPage = await noScriptContext.newPage();
  await noScriptPage.goto('http://127.0.0.1:4317', { waitUntil: 'networkidle' });
  await expect(noScriptPage.locator('.collection-header .reveal')).toHaveCSS('opacity', '1');
  await expect(noScriptPage.getByRole('heading', { name: 'Explore Our Equipment.' })).toBeVisible();
  await noScriptContext.close();
  console.log(JSON.stringify({ layout, mobilePhoto, gridTop, noScriptContentVisible: true, errors }));
  if (errors.length) throw new Error('Browser errors during collection capture');
} finally {
  await browser.close();
}
