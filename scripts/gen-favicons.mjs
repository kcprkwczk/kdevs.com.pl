// Generuje komplet faviconów z public/favicon.svg (źródło prawdy = logo marki).
// Rastry i .ico składane na białym zaokrąglonym kaflu (czytelność w zakładce i na iOS);
// sam favicon.svg zostaje czystym logo. Uruchom: node scripts/gen-favicons.mjs
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const OUT = fileURLToPath(new URL('../public', import.meta.url));

const raw = readFileSync(`${OUT}/favicon.svg`, 'utf8').trim();
const inner = raw
  .replace(/^[\s\S]*?<svg[^>]*>/i, '')
  .replace(/<\/svg>\s*$/i, '')
  .trim();

const tile = (size) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="${size}" height="${size}">` +
  `<rect width="32" height="32" rx="7" fill="#ffffff"/>` +
  `<g transform="translate(4 4) scale(0.75)">${inner}</g>` +
  `</svg>`;

const png = (size) =>
  sharp(Buffer.from(tile(size)))
    .png({ compressionLevel: 9 })
    .toBuffer();

for (const [name, size] of [
  ['favicon-32.png', 32],
  ['favicon-192.png', 192],
  ['apple-touch-icon.png', 180],
]) {
  const buf = await png(size);
  writeFileSync(`${OUT}/${name}`, buf);
  console.log(name, `${size}px`, buf.length, 'B');
}

const p32 = await png(32);
const ico = Buffer.alloc(22 + p32.length);
ico.writeUInt16LE(0, 0);
ico.writeUInt16LE(1, 2);
ico.writeUInt16LE(1, 4);
ico.writeUInt8(32, 6);
ico.writeUInt8(32, 7);
ico.writeUInt8(0, 8);
ico.writeUInt8(0, 9);
ico.writeUInt16LE(1, 10);
ico.writeUInt16LE(32, 12);
ico.writeUInt32LE(p32.length, 14);
ico.writeUInt32LE(22, 18);
p32.copy(ico, 22);
writeFileSync(`${OUT}/favicon.ico`, ico);
console.log('favicon.ico', ico.length, 'B');
