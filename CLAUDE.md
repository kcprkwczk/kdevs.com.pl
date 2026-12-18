# kdevs.com.pl — strona firmowa

Statyczna strona firmowa KDevs. Stack: **Astro + Tailwind CSS v4**. Priorytety: SEO-first, nowoczesny i nietuzinkowy design, statyczny output.

## Źródła prawdy (MCP — nie zgaduj z pamięci)

- **Astro** — API, routing, content collections, integracje: zawsze sprawdzaj w MCP `astro-docs` przed użyciem.
- **Tailwind CSS v4** (i inne biblioteki) — zawsze sprawdzaj aktualne API w MCP `context7`, nie polegaj na pamięci (v4 różni się istotnie od v3: konfiguracja w CSS przez `@theme`, brak `tailwind.config.js` jako domyślnego wejścia itd.).

## Workflow UI (obowiązkowy po każdej większej zmianie)

1. Uruchom `npm run dev`.
2. Przez Playwright (MCP) zrób screenshoty:
   - **desktop: 1440px** szerokości,
   - **mobile: 390px** szerokości.
3. Oceń screenshoty krytycznie, popraw niedociągnięcia.
4. Dopiero zweryfikowany wizualnie wynik pokazuj użytkownikowi.

## Design

- Korzystaj z wtyczki **frontend-design**.
- Unikaj generycznego „AI looku": żadnych fioletowych gradientów, nie same karty z `shadow`, nie domyślny Inter wszędzie.
- Celuj w charakterny, dopracowany, markowy wygląd.

## Treści — content collections

- Wszystkie treści (wpisy, podstrony, projekty itp.) trzymaj w **content collections**: pliki **MDX** + schemat walidacji **zod**.
- Cel: inny agent (np. Hermes) może dopisywać wpisy i podstrony bez dotykania komponentów. Komponenty renderują, treść żyje w `src/content/`.

## Konwencje repo

- Bez komentarzy w kodzie i bez atrybucji „Claude" w commitach.
- `AGENTS.md` to symlink do tego pliku (używa go Hermes) — edytuj tylko `CLAUDE.md`.
