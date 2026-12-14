import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
const base = 'https://cdn.shopify.com/s/files/1/0855/5869/0100/files/';
const assets = [
  {file:'machine-live.webp',url:base+'vtm-vending-machine-operator-pokemon-cards-go-live.webp?v=1788714093'},
  {file:'tin-lifter-installed.webp',url:base+'nicotine-pouch-adapter-coil-vending-machine-installed.avif?v=1791504001'},
];
for (const asset of assets) {
  const response = await fetch(asset.url);
  if (!response.ok) throw new Error(`${asset.file}: ${response.status}`);
  await sharp(Buffer.from(await response.arrayBuffer())).resize({width:1280,withoutEnlargement:true}).webp({quality:88}).toFile(`public/images/machines/${asset.file}`);
  console.log(asset.file);
}
const css = await (await fetch('https://fonts.googleapis.com/css2?family=Roboto:wght@100..900&display=swap', {headers:{'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'}})).text();
const matches = [...css.matchAll(/url\((https:[^)]+)\)/g)];
if (!matches.length) throw new Error('Roboto font URL missing');
const fontResponse = await fetch(matches.at(-1)[1]);
if (!fontResponse.ok) throw new Error('Font download failed');
await writeFile('public/fonts/roboto-latin.woff2', Buffer.from(await fontResponse.arrayBuffer()));
const license = await fetch('https://raw.githubusercontent.com/google/fonts/main/ofl/roboto/OFL.txt');
if (!license.ok) throw new Error('Font licence download failed');
await writeFile('docs/licenses/Roboto-OFL.txt', await license.text());
const manifest = JSON.parse(await readFile('docs/machine-asset-sources.json','utf8'));
for (const asset of assets) if (!manifest.assets.some(item=>item.file===asset.file)) manifest.assets.push({...asset,source:'https://vtmvending.com/collections/vape-vending-machines'});
await writeFile('docs/machine-asset-sources.json',JSON.stringify(manifest,null,2));
console.log('Roboto and source manifest saved');
