import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1672, height: 941 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('http://127.0.0.1:4317', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.hero-photo img').evaluate(node => node.decode());
  await mkdir('docs/screenshots', { recursive: true });
  const style = 'nextjs-portal { visibility: hidden !important; }';
  await page.screenshot({ path: 'docs/screenshots/hero-reference-desktop.png', style });
  const layout = await page.locator('.reference-hero').evaluate(node => ({
    heroHeight: node.getBoundingClientRect().height,
    headlineHeight: node.querySelector('h1').getBoundingClientRect().height,
    headlineFont: getComputedStyle(node.querySelector('h1')).fontSize,
    headlineFamily: getComputedStyle(node.querySelector('h1')).fontFamily,
    buttons: [...node.querySelectorAll('.hero-actions a')].map(link => ({ text: link.innerText, href: link.getAttribute('href') }))
  }));
  await page.locator('.nav-dropdown summary').first().click();
  await page.getByRole('link', { name: 'View all machines', exact: true }).waitFor({ state: 'visible' });
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: 'docs/screenshots/hero-reference-mobile.png', style });
  await page.locator('.reference-hero').screenshot({ path: 'docs/screenshots/hero-reference-mobile-section.png', style });
  console.log(JSON.stringify({ layout, errors }));
  if (errors.length) throw new Error('Browser errors in hero preview');
} finally {
  await browser.close();
}
