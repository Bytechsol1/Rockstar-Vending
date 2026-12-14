import { readFile } from 'node:fs/promises';
import sharp from 'sharp';
const asset = JSON.parse(await readFile('docs/hero-reference-image.json', 'utf8'));
await sharp(asset.generatedFile).webp({ quality: 92, effort: 6 }).toFile(asset.savedFile);
console.log(asset.savedFile);
