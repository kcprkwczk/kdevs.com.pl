// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import node from '@astrojs/node';

const fontsource = fontProviders.fontsource();

// Adres produkcyjny — wymagany dla sitemapy, canonicali i OG.
// https://astro.build/config
export default defineConfig({
  site: 'https://kdevs.com.pl',
  // Statyczny output. Tylko /api/contact jest renderowane na żądanie (prerender = false).
  adapter: node({ mode: 'standalone' }),
  integrations: [mdx(), react(), sitemap({ filter: (page) => !page.includes('/open-graph') })],
  image: {
    // Tailwind v4 używa @layer (niższa specyficzność). Astro domyślnie dodaje
    // style obrazów przez :where(), które wygrywają z Tailwindem — wyłączamy je.
    responsiveStyles: false,
  },
  // Natywne, self-hosted fonty (Fonts API). Kierunek „Schemat": display + body.
  fonts: [
    {
      provider: fontsource,
      name: 'Space Grotesk',
      cssVariable: '--font-space-grotesk',
      weights: [500, 700],
    },
    {
      provider: fontsource,
      name: 'IBM Plex Sans',
      cssVariable: '--font-plex-sans',
      weights: [400, 500, 600],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  // Adapter @astrojs/node + integracja React dołączane są na etapie formularza
  // kontaktowego (endpoint /api/contact). Reszta strony jest w pełni statyczna.
});
