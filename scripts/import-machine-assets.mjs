import { readFile, writeFile, mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const catalog = JSON.parse(await readFile('.tools/vtm-products.json', 'utf8')).products;
const slugs = ['mini-wall', 'slim-wall', 'mega-wall', 'slim-tower', 'weather-wall', 'pouch-stacker', 'pedestal-stand', 'machine-wrap', 'tin-lifter', 'id-scanner'];
const base = 'https://cdn.shopify.com/s/files/1/0855/5869/0100/files/';
const tasks = catalog.flatMap((p, i) => {
  const indices = i === 6 ? [1, 2] : i === 7 ? [2, 4] : [0, 1];
  return indices.map((index, j) => ({ file: `${slugs[i]}${j ? '-detail' : ''}.webp`, url: p.images[index].src, source: `https://vtmvending.com/products/${p.handle}` }));
});
tasks.find(task => task.file === 'machine-wrap.webp').url = base + 'mystery-box-vending-machine-custom-wrap-slim-wall.webp?v=1797167346';
const extra = {
  'hero-machine': 'vtm-vape-nicotine-pouch-mystery-nightlife-vending-machine-bar.webp?v=1793488022',
  'machine-lineup': 'vtm-vending-machine-lineup-tcg-tower-nicotine-kiosk.webp?v=1788714002',
  'machine-unboxing': 'vtm-vending-machine-unboxing-delivery-setup.webp?v=1788714070',
  'machine-configure': 'vtm-vending-machine-app-configure-inventory-pokemon.webp?v=1788714085',
  'coil-guide': 'slim-wall-vape-vending-machine-coil-sizes-35mm-45mm-55mm-trimmed.webp?v=1796733509',
};
for (const size of [22, 35, 45, 50, 55, 70]) extra[`coil-${size}`] = `vtm-vending-machine-coil-${size}mm-spiral-silver.webp`;
for (const [name, path] of Object.entries(extra)) tasks.push({ file: `${name}.webp`, url: base + path, source: 'https://vtmvending.com/collections/vape-vending-machines' });
await mkdir('public/images/machines', { recursive: true });
const selectedTasks = process.argv[2] ? tasks.filter(task => task.file === process.argv[2]) : tasks;
for (let start = 0; start < selectedTasks.length; start += 4) {
  await Promise.all(selectedTasks.slice(start, start + 4).map(async task => {
    const url = new URL(task.url); url.searchParams.set('width', task.file === 'hero-machine.webp' ? '1280' : '1000');
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${task.file}: ${response.status}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    await sharp(bytes).resize({ width: task.file === 'hero-machine.webp' ? 1280 : 1000, withoutEnlargement: true }).webp({ quality: 88 }).toFile(`public/images/machines/${task.file}`);
    console.log(task.file);
  }));
}
await writeFile('docs/machine-asset-sources.json', JSON.stringify({ retrieved: '2026-12-14', purpose: 'User-requested local machine catalog. Source photos retained; no manufacturer affiliation or image license is implied. Confirm publication rights before public launch.', assets: tasks }, null, 2));
if (process.argv[2]) process.exit(0);
await mkdir('public/fonts', { recursive: true });
const css = await (await fetch('https://fonts.googleapis.com/css2?family=Michroma&display=swap', { headers: { 'User-Agent': 'Mozilla/5.0' } })).text();
const fontUrl = css.match(/url\((https:[^)]+)\)/)?.[1];
if (!fontUrl) throw new Error('Font URL missing');
await writeFile('public/fonts/michroma.woff2', Buffer.from(await (await fetch(fontUrl)).arrayBuffer()));
const license = await fetch('https://raw.githubusercontent.com/google/fonts/main/ofl/michroma/OFL.txt');
await writeFile('docs/licenses/Michroma-OFL.txt', await license.text());
