import sharp from 'sharp';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const manifestPath = 'docs/equipment-image-enhancements.json';
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
for (const asset of manifest.assets) {
  await mkdir(dirname(asset.savedFile), { recursive: true });
  // Optimize the imagegen edit without resizing, recoloring, or flattening alpha.
  await sharp(asset.generatedFile).webp({ quality: 95, alphaQuality: 100, effort: 6 }).toFile(asset.savedFile);
  const metadata = await sharp(asset.savedFile).metadata();
  if (asset.transparent && !metadata.hasAlpha) throw new Error(`Missing alpha: ${asset.name}`);
  asset.output = { width: metadata.width, height: metadata.height, bytes: (await stat(asset.savedFile)).size, hasAlpha: metadata.hasAlpha };
  console.log(JSON.stringify({ name: asset.name, ...asset.output }));
}
await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
