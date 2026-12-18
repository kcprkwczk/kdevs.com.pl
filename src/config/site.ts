/**
 * Globalne stałe strony i domyślne wartości SEO.
 * Tytuły/opisy pojedynczych stron nadpisują te wartości przez komponent <SEO>.
 */
export const site = {
  url: 'https://kdevs.com.pl',
  lang: 'pl',
  locale: 'pl_PL',
  name: 'KDevs',

  // Domyślny tytuł (strona główna) oraz szablon dla podstron (%s = tytuł strony).
  titleDefault: 'Strony, aplikacje i automatyzacje dla firm | KDevs',
  titleTemplate: '%s | KDevs',

  // Domyślny meta description (nadpisywany per strona).
  description:
    'Strony internetowe, aplikacje i automatyzacje, które przynoszą klientów i oszczędzają czas. Jedna osoba od początku do końca, bez pośredników. Zdalnie w całej Polsce.',

  // Domyślny obraz OG (generowany na etapie SEO).
  ogImageDefault: '/open-graph/default.png',
} as const;

export type Site = typeof site;
