/**
 * seo-lint — prosty audyt SEO wygenerowanych stron (dist/client).
 * Sprawdza: obecność i długość <title> i meta description, dokładnie jeden <h1>,
 * atrybut alt przy obrazach, brak duplikatów title, obecność canonical.
 * Uruchom po buildzie: `node scripts/seo-lint.mjs`. Kod wyjścia 1 przy błędach.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist/client';
const MAX_TITLE = 60;
const MAX_DESC = 160;

function wszystkieHtml(dir) {
  const out = [];
  for (const wpis of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, wpis.name);
    if (wpis.isDirectory()) out.push(...wszystkieHtml(p));
    else if (wpis.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const bledy = [];
const ostrzezenia = [];
const tytuly = new Map();

let pliki;
try {
  pliki = wszystkieHtml(DIST);
} catch {
  console.error(`seo-lint: brak katalogu ${DIST}. Uruchom najpierw "astro build".`);
  process.exit(1);
}

for (const plik of pliki) {
  const html = readFileSync(plik, 'utf8');
  const url =
    '/' +
    relative(DIST, plik)
      .replace(/(^|\/)index\.html$/, '$1')
      .replace(/\.html$/, '');
  const noindex = /name="robots"\s+content="noindex/.test(html);

  const title = (html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '').trim();
  if (!title) bledy.push(`${url} — brak <title>`);
  else {
    if (title.length > MAX_TITLE)
      ostrzezenia.push(`${url} — title ma ${title.length} znaków (>${MAX_TITLE})`);
    if (!noindex) {
      if (tytuly.has(title))
        bledy.push(`${url} — zduplikowany <title> (również: ${tytuly.get(title)})`);
      else tytuly.set(title, url);
    }
  }

  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  if (!desc) bledy.push(`${url} — brak meta description`);
  else if (desc.length > MAX_DESC)
    ostrzezenia.push(`${url} — description ma ${desc.length} znaków (>${MAX_DESC})`);

  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 === 0) bledy.push(`${url} — brak <h1>`);
  else if (h1 > 1) bledy.push(`${url} — ${h1} elementów <h1> (powinien być 1)`);

  for (const img of html.match(/<img\b[^>]*>/g) ?? []) {
    if (!/\balt=/.test(img)) bledy.push(`${url} — obraz bez atrybutu alt`);
  }

  if (!/rel="canonical"/.test(html)) ostrzezenia.push(`${url} — brak linku canonical`);
}

console.log(`seo-lint: sprawdzono ${pliki.length} stron.`);
for (const o of ostrzezenia) console.log(`  ⚠ ${o}`);
for (const b of bledy) console.log(`  ✗ ${b}`);

if (bledy.length) {
  console.error(`\nseo-lint: ${bledy.length} błędów, ${ostrzezenia.length} ostrzeżeń.`);
  process.exit(1);
}
console.log(`\nseo-lint: OK (${ostrzezenia.length} ostrzeżeń).`);
