import fs from 'node:fs/promises';
import path from 'node:path';

const rawBase = 'https://raw.githubusercontent.com/agrille/blanc-barber-011/main';
const assets = [
  'public/images/hero-portrait.jpg',
  'public/images/look-fade.jpg',
  'public/images/look-mullet.jpg',
  'public/images/look-crop.jpg',
  'public/images/studio-backstage.jpg',
  'public/images/ink-a.webp',
  'public/images/ink-b.webp',
  'public/fonts/font.css',
  'public/fonts/OFL.txt',
];

await Promise.all(
  assets.map(async (relPath) => {
    const res = await fetch(`${rawBase}/${relPath}`);
    if (!res.ok) throw new Error(`Failed to fetch ${relPath}: ${res.status}`);
    await fs.mkdir(path.dirname(relPath), { recursive: true });
    await fs.writeFile(relPath, Buffer.from(await res.arrayBuffer()));
    console.log(`synced ${relPath}`);
  })
);
