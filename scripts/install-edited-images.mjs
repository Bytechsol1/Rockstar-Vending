import { readFile, mkdir, copyFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import sharp from 'sharp';

const manifest = JSON.parse(await readFile('docs/image-edits-2026-12-15.json', 'utf8'));
for (const asset of manifest.assets) {
  await mkdir(dirname(asset.savedFile), { recursive: true });
  await sharp(asset.generatedFile)
    .resize({ width: asset.name === 'hero-rockstar' ? 1536 : 1254, withoutEnlargement: true })
    .webp({ quality: 90, effort: 6 })
    .toFile(asset.savedFile);
  console.log(asset.savedFile);
}
// This blue installation photo has no mint background and is retained verbatim.
await copyFile('public/images/machines/tin-lifter-detail.webp', 'public/images/machines/gold/tin-lifter-detail.webp');
