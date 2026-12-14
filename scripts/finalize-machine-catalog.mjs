import { readFile, writeFile } from 'node:fs/promises';
// Version local photo URLs after replacing an image to bypass optimized-image caches.
for (const file of ['src/components/ui/machine-catalog.tsx','src/components/ui/machine-gallery.tsx','src/components/ui/machine-sections.tsx','src/app/contact/page.tsx']) {
  const text = await readFile(file, 'utf8');
  await writeFile(file, text.replace(/\.webp(?!\?)/g, '.webp?v=20261214'));
}
const privacyPath = 'src/app/privacy-policy/page.tsx';
const privacy = await readFile(privacyPath, 'utf8');
if (!privacy.includes('Machine enquiry messages')) await writeFile(privacyPath, privacy.replace('<h2>What you provide</h2>', '<h2>Machine enquiry messages</h2><p>The machine enquiry tool prepares text in your browser. It is not saved to browser storage or submitted to our server. Copying places the prepared message on your clipboard. If you send it through Instagram, that service handles the message under its own privacy terms.</p><h2>What you provide</h2>'));
const contentPath = 'src/data/content.ts';
const content = await readFile(contentPath, 'utf8');
await writeFile(contentPath, content.replace('This website provides company information and customer support. It does not process purchases, identity checks, or age verification.', 'This website presents vending machines and equipment, with customer support for existing machine issues. It does not process identity checks or age verification.'));
