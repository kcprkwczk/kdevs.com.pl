// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Adres produkcyjny — wymagany dla sitemapy, canonicali i OG.
// https://astro.build/config
export default defineConfig({
  site: 'https://kdevs.com.pl',
  integrations: [
    mdx(),
    sitemap({
      i18n: undefined,
    }),
  ],
  image: {
    // Tailwind v4 używa @layer (niższa specyficzność). Astro domyślnie dodaje
    // style obrazów przez :where(), które wygrywają z Tailwindem — wyłączamy je,
    // aby to Tailwind kontrolował wygląd obrazów.
    responsiveStyles: false,
  },
  vite: {
    plugins: [tailwindcss()],
  },
  // Adapter @astrojs/node + integracja React dołączane są na etapie formularza
  // kontaktowego (endpoint /api/contact). Reszta strony jest w pełni statyczna.
});
