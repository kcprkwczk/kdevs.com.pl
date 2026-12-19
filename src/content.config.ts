import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Content Collections — źródło prawdy dla treści strony.
 *
 * Zasada: komponenty RENDERUJĄ, treść ŻYJE tutaj (pliki MDX/MD w src/content/**).
 * Agent utrzymujący stronę (Hermes) edytuje wyłącznie pliki treści zgodnie z tymi
 * schematami. Zmiana schematu = zmiana komponentów = wymaga PR i akceptacji.
 *
 * Astro v5+ Content Layer API: każda kolekcja ma `loader: glob(...)`
 * (zamiast dawnego `type: 'content'`). Wpisy mają `.id` (dawne `.slug` usunięte).
 */

// Wspólny podschemat SEO — opcjonalny override meta dla pojedynczego wpisu.
const seo = z
  .object({
    title: z.string().optional(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    noindex: z.boolean().default(false),
  })
  .optional();

// ── Usługi ────────────────────────────────────────────────────────────────
// Trzy strony usługowe. Wspólny szablon renderuje strukturalny frontmatter,
// a ciało MDX dostarcza rozwinięcia narracyjne.
const uslugi = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/uslugi' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(), // nazwa usługi, np. "Strony internetowe"
      tagline: z.string(), // główna obietnica (podtytuł hero)
      opis: z.string(), // meta description / krótki opis
      cenaOd: z.string(), // np. "2000 zł" — WYŁĄCZNIE ceny z tabeli brief
      czas: z.string(), // np. "2–4 tygodnie"
      ikona: z.string().optional(), // identyfikator ikony usługi
      kolejnosc: z.number().default(99), // kolejność na liście usług
      // Wariant hero: 'strony' = dedykowany pierwszy ekran (szkic przeglądarki, punkty, pasek faktów)
      heroWariant: z.enum(['domyslny', 'strony']).default('domyslny'),
      heroEyebrow: z.string().optional(), // nadtytuł nad H1
      heroHeadline: z.string().optional(), // H1 (gdy inny niż title; title zostaje krótki do <title>)
      heroSubhead: z.string().optional(), // podtytuł hero (gdy inny niż tagline)
      heroBullets: z.array(z.string()).default([]), // punkty wartości nad linią gięcia
      trustStrip: z.array(z.string()).default([]), // pasek faktów/zaufania pod hero
      technologie: z.array(z.object({ nazwa: z.string(), kiedy: z.string() })).default([]), // kafle „na czym robię"
      technologieTytul: z.string().optional(), // nagłówek sekcji technologii
      technologieOpis: z.string().optional(), // wstęp sekcji technologii
      ktoRobi: z.string().optional(), // blok „z kim pracujesz" (domyślnie wspólny tekst)
      ktoRobiTytul: z.string().optional(), // nagłówek bloku „z kim pracujesz"
      ctaKoncoweTytul: z.string().optional(), // nagłówek końcowego CTA
      ctaKoncoweOpis: z.string().optional(), // opis końcowego CTA
      problem: z.string().optional(), // sekcja "problem klienta"
      rozwiazanie: z.string().optional(), // sekcja "rozwiązanie"
      coDostajesz: z.array(z.object({ tytul: z.string(), opis: z.string() })).default([]),
      zastosowania: z
        .array(
          z.object({
            branza: z.string(),
            opis: z.string(),
            rezultat: z.string().optional(), // tylko jakościowo, BEZ zmyślonych liczb
          }),
        )
        .default([]),
      proces: z.array(z.object({ tytul: z.string(), opis: z.string() })).default([]),
      faqKategoria: z.string().optional(), // dociąga wpisy FAQ o tej kategorii
      powiazaneUslugi: z.array(reference('uslugi')).default([]),
      pakiety: z
        .array(
          z.object({
            nazwa: z.string(),
            cena: z.string(),
            opis: z.string(),
            zawiera: z.array(z.string()).default([]),
            wyrozniony: z.boolean().default(false),
          }),
        )
        .default([]),
      // Opcjonalny produkt opieki (abonament po wdrożeniu).
      opieka: z
        .object({
          cena: z.string(),
          opis: z.string(),
          zawiera: z.array(z.string()).default([]),
          gwiazdka: z.string().optional(),
        })
        .optional(),
      cta: z.object({ tekst: z.string(), href: z.string() }).optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      seo,
      draft: z.boolean().default(false),
    }),
});

// ── Blog ──────────────────────────────────────────────────────────────────
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      opis: z.string(), // meta description + lead
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      autor: z.string().default('Kacper Kawczak'),
      tags: z.array(z.string()).default([]),
      kategoria: z.string().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      seo,
      draft: z.boolean().default(false), // true = nie publikuje się w buildzie
    }),
});

// ── Realizacje ──────────────────────────────────────────────────────────────
// Na start: dema/koncepty wyraźnie oznaczone. Gotowe na prawdziwe case studies.
const realizacje = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/realizacje' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      opis: z.string(),
      typ: z.enum(['demo', 'koncept', 'case-study']).default('demo'),
      branza: z.string(),
      rok: z.number().optional(),
      uslugi: z.array(z.string()).default([]), // powiązane usługi (id: strony-internetowe | aplikacje | automatyzacje)
      wyzwanie: z.string().optional(),
      rozwiazanie: z.string().optional(),
      efekt: z.string().optional(), // jakościowo, BEZ zmyślonych metryk
      technologie: z.array(z.string()).default([]),
      linkZewnetrzny: z.string().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      kolejnosc: z.number().default(99),
      seo,
      draft: z.boolean().default(false),
    }),
});

// ── Podstrony lokalne ───────────────────────────────────────────────────────
// Unikalna treść per miasto/region. Jeśli brak unikalnej treści → noindex: true.
const lokalne = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/lokalne' }),
  schema: ({ image }) =>
    z.object({
      miasto: z.string(),
      miastoW: z.string().optional(), // miasto w miejscowniku, np. „Katowicach" (frazy „w ...")
      region: z.string(),
      title: z.string(),
      opis: z.string(),
      obszar: z.array(z.string()).default([]), // sąsiednie miejscowości / zakres obsługi
      cover: image().optional(),
      kolejnosc: z.number().default(99),
      noindex: z.boolean().default(false),
      seo,
      draft: z.boolean().default(false),
    }),
});

// ── FAQ ─────────────────────────────────────────────────────────────────────
// Jedno pytanie = jeden plik. `odpowiedz` jako czysty tekst (używany też w JSON-LD FAQPage).
const faq = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/faq' }),
  schema: () =>
    z.object({
      pytanie: z.string(),
      odpowiedz: z.string(),
      kategoria: z
        .enum(['ogolne', 'strony', 'aplikacje', 'automatyzacje', 'ceny', 'wspolpraca'])
        .default('ogolne'),
      kolejnosc: z.number().default(99),
      draft: z.boolean().default(false),
    }),
});

export const collections = { uslugi, blog, realizacje, lokalne, faq };
