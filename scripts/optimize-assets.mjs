import sharp from 'sharp';
import { readdir } from 'node:fs/promises';
import path from 'node:path';
const directory = path.resolve('public/images');
for (const file of await readdir(directory)) {
  if (!file.endsWith('.png')) continue;
  await sharp(path.join(directory, file)).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 86 }).toFile(path.join(directory, file.replace('.png', '.webp')));
  console.log(`Optimized ${file}`);
}
