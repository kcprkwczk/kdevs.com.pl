/**
 * link-check — weryfikuje wewnętrzne linki w zbudowanych stronach (dist/client).
 * Dla każdego href zaczynającego się od "/" sprawdza, czy prowadzi do istniejącej
 * strony lub pliku. Pomija linki zewnętrzne, mailto, tel i kotwice.
 * Uruchom po buildzie: `node scripts/link-check.mjs`. Kod wyjścia 1 przy martwych linkach.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist/client';

function wszystkieHtml(dir) {
  const out = [];
  for (const wpis of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, wpis.name);
    if (wpis.isDirectory()) out.push(...wszystkieHtml(p));
    else if (wpis.name.endsWith('.html')) out.push(p);
  }
  return out;
}

function istnieje(sciezka) {
  const czysta = sciezka.split('#')[0].split('?')[0];
  if (czysta === '/' || czysta === '') return existsSync(join(DIST, 'index.html'));
  const bez = czysta.replace(/^\//, '').replace(/\/$/, '');
  return (
    existsSync(join(DIST, bez)) ||
    existsSync(join(DIST, `${bez}.html`)) ||
    existsSync(join(DIST, bez, 'index.html'))
  );
}

let pliki;
try {
  pliki = wszystkieHtml(DIST);
} catch {
  console.error(`link-check: brak katalogu ${DIST}. Uruchom najpierw "astro build".`);
  process.exit(1);
}

const martwe = [];
let sprawdzone = 0;

for (const plik of pliki) {
  const html = readFileSync(plik, 'utf8');
  const url = '/' + relative(DIST, plik).replace(/(^|\/)index\.html$/, '$1');
  const hrefy = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  for (const href of hrefy) {
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    if (href.startsWith('/#')) continue;
    sprawdzone++;
    if (!istnieje(href)) martwe.push(`${url} → ${href}`);
  }
}

console.log(
  `link-check: sprawdzono ${sprawdzone} wewnętrznych linków na ${pliki.length} stronach.`,
);
if (martwe.length) {
  for (const m of martwe) console.log(`  ✗ martwy link: ${m}`);
  console.error(`\nlink-check: ${martwe.length} martwych linków.`);
  process.exit(1);
}
console.log('link-check: OK, brak martwych linków.');
