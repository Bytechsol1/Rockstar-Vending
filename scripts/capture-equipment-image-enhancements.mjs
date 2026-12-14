import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

const browser = await chromium.launch({ channel: 'msedge', headless: true });
const results = [];
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  page.setDefaultTimeout(90000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await mkdir('docs/screenshots', { recursive: true });
  for (const width of [1440, 768, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('http://127.0.0.1:4317', { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => document.fonts.ready);
    const targets = page.locator('.step-image img, .coil-intro > img, .accessory-spotlight img');
    for (const image of await targets.all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate(node => node.decode());
    }
    const images = await targets.evaluateAll(nodes => nodes.map(node => ({
      source: new URL(node.currentSrc).searchParams.get('url'),
      quality: new URL(node.currentSrc).searchParams.get('q'),
      loaded: node.complete && node.naturalWidth > 0,
      width: node.getBoundingClientRect().width,
      height: node.getBoundingClientRect().height,
    })));
    if (images.length !== 7 || images.some(image => !image.loaded || image.quality !== '95' || !image.source.includes('/enhanced/'))) throw new Error('Enhanced image delivery failed');
    if (images[2].source !== images[5].source) throw new Error('Coil graphic is inconsistent');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    if (overflow) throw new Error(`Horizontal overflow at ${width}px`);
    const style = 'nextjs-portal, .site-header, .skip-link, .contact-dock { visibility: hidden !important; }';
    for (const [name, selector] of [['steps', '.machine-process'], ['coils', '.coil-intro'], ['pouches', '.accessory-spotlight']]) {
      await page.locator(selector).screenshot({ path: `docs/screenshots/enhanced-${name}-${width}.png`, style, caret: 'initial', scale: 'css' });
    }
    results.push({ width, images, overflow });
  }
  await writeFile('docs/equipment-image-browser-check.json', JSON.stringify({ results, errors }, null, 2) + '\n');
  console.log(JSON.stringify({ widths: results.map(result => result.width), imagesChecked: results.reduce((sum, result) => sum + result.images.length, 0), errors }));
  if (errors.length) throw new Error('Page errors during review');
} finally {
  await browser.close();
}
