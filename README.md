# kdevs.com.pl

Statyczna strona firmowa **KDevs** — strony internetowe, aplikacje i automatyzacje dla małych
i średnich firm. Priorytety: SEO-first, nowoczesny design, maksymalna wydajność.

## Stack

- **[Astro](https://astro.build)** (statyczny output, TypeScript strict)
- **[Tailwind CSS v4](https://tailwindcss.com)** (tokeny designu w CSS przez `@theme`)
- **Content Collections** (MDX + walidacja zod) — cała treść żyje w `src/content/`
- React island tylko dla formularza kontaktowego; endpoint `/api/contact` (adapter `@astrojs/node`)

## Komendy

| Komenda            | Działanie                                              |
| :----------------- | :----------------------------------------------------- |
| `npm install`      | Instalacja zależności                                  |
| `npm run dev`      | Serwer deweloperski (`localhost:4321`)                 |
| `npm run build`    | `astro check` + build produkcyjny do `./dist/`         |
| `npm run preview`  | Podgląd zbudowanej strony lokalnie                     |
| `npm run check`    | Type-check (`astro check`)                             |
| `npm run format`   | Formatowanie (Prettier)                                |

## Struktura

```
src/
├─ components/     # ui/, layout/, sections/, seo/ — renderują treść
├─ config/         # company.ts (dane firmy), site.ts (SEO), nav.ts (menu)
├─ content/        # TREŚĆ: uslugi/, blog/, realizacje/, lokalne/, faq/ (MDX)
├─ content.config.ts  # schematy zod kolekcji
├─ layouts/        # BaseLayout.astro i layouty podstron
├─ pages/          # trasy (file-based routing)
└─ styles/         # global.css — tokeny designu (@theme)
```

## Treść i edycja

Cała treść (usługi, wpisy, realizacje, podstrony lokalne, FAQ) to pliki MDX/MD w `src/content/`
walidowane schematami z `src/content.config.ts`. Zasady edycji treści (również dla agenta
utrzymującego stronę) opisuje **[AGENTS.md](./AGENTS.md)**.

## Konfiguracja

Dane firmy, SMTP i analityka to zmienne/placeholdery — patrz `src/config/company.ts`
oraz `.env.example`. Sekrety wyłącznie w `.env` (poza repo).

## Wdrożenie

Na później. Pliki przygotowawcze (Docker, Caddy, deploy) trafią do `deploy/` wraz z instrukcją
`deploy/README.md`. Automatyczny deploy pozostaje wyłączony do czasu postawienia serwera.
