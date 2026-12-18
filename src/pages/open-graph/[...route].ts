import { OGImageRoute } from 'astro-og-canvas';
import { getCollection } from 'astro:content';
import { site } from '../../config/site';

const uslugi = await getCollection('uslugi', ({ data }) => !data.draft);
const blog = await getCollection('blog', ({ data }) => !data.draft);
const realizacje = await getCollection('realizacje', ({ data }) => !data.draft);
const lokalne = await getCollection('lokalne', ({ data }) => !data.draft);

type Strona = { title: string; description: string };

const pages: Record<string, Strona> = {
  home: { title: 'Strony, aplikacje i automatyzacje dla firm', description: site.description },
  blog: {
    title: 'Blog',
    description: 'Konkretne porady o stronach, aplikacjach i automatyzacjach dla małych firm.',
  },
  realizacje: {
    title: 'Realizacje i koncepty',
    description: 'Pomysły pokazujące, co da się zrobić dla małych firm.',
  },
  kontakt: {
    title: 'Kontakt',
    description: 'Napisz albo zadzwoń. Odpowiadam osobiście, bezpłatna rozmowa.',
  },
  'jak-pracuje': {
    title: 'Jak pracuję',
    description: 'Prosty proces od pierwszej rozmowy po opiekę. Jasne ceny i terminy.',
  },
  'kto-za-tym-stoi': {
    title: 'Kto za tym stoi',
    description: 'Kacper Kawczak, założyciel KDevs. Pracujesz bezpośrednio ze mną.',
  },
  'polityka-prywatnosci': {
    title: 'Polityka prywatności',
    description: 'Jak KDevs przetwarza dane z formularza kontaktowego.',
  },
  '404': { title: 'Nie znaleziono strony', description: 'Tej strony tu nie ma.' },
  'kontakt--dziekujemy': { title: 'Dziękuję', description: 'Wiadomość została wysłana.' },
  default: { title: 'KDevs', description: site.description },
};

for (const u of uslugi) pages[u.id] = { title: u.data.title, description: u.data.tagline };
for (const w of blog) pages[`blog--${w.id}`] = { title: w.data.title, description: w.data.opis };
for (const r of realizacje)
  pages[`realizacje--${r.id}`] = { title: r.data.title, description: r.data.opis };
for (const l of lokalne)
  pages[`lokalnie--${l.id}`] = { title: l.data.title, description: l.data.opis };

export const { getStaticPaths, GET } = await OGImageRoute({
  pages,
  getImageOptions: (_path, page: Strona) => ({
    title: page.title,
    description: page.description,
    bgGradient: [
      [246, 248, 251],
      [233, 240, 255],
    ],
    border: { color: [31, 94, 255], width: 20, side: 'inline-start' },
    padding: 70,
    font: {
      title: {
        families: ['Space Grotesk'],
        weight: 'Bold',
        color: [14, 23, 38],
      },
      description: {
        families: ['Inter'],
        color: [81, 96, 122],
      },
    },
    fonts: ['./src/assets/og-fonts/SpaceGrotesk.ttf', './src/assets/og-fonts/Inter.ttf'],
  }),
});
