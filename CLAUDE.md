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

## Dla agenta treści (Hermes)

### Gdzie jest treść

Cała treść żyje w `src/content/` (kolekcje MDX/MD walidowane zod w `src/content.config.ts`):

- `uslugi/` — strony usług. Frontmatter: `title, tagline, opis, cenaOd, czas, ikona, kolejnosc, problem, rozwiazanie, coDostajesz[], zastosowania[], proces[], faqKategoria, cta, draft`.
- `blog/` — wpisy: `title, opis, pubDate, updatedDate?, autor, tags[], kategoria, draft`. `draft: true` = nie publikuje się (widać tylko w `npm run dev`).
- `realizacje/` — koncepty/case studies: `title, opis, typ (demo|koncept|case-study), branza, uslugi[], wyzwanie?, rozwiazanie?, efekt?, technologie[], kolejnosc, draft`.
- `lokalne/` — podstrony miast: `miasto, region, title, opis, obszar[], kolejnosc, noindex, draft`. Treść MUSI być unikalna per miasto (nie doorway). Brak unikalnej treści → `noindex: true`.
- `faq/` — pytania: `pytanie, odpowiedz, kategoria (ogolne|strony|aplikacje|automatyzacje|ceny|wspolpraca), kolejnosc`. `ogolne` = FAQ na stronie głównej; `strony|aplikacje|automatyzacje` = FAQ na stronach usług.

Dane firmy (NIP, adres, telefon, e-mail), nawigacja i proces współpracy: `src/config/` (`company.ts`, `nav.ts`, `site.ts`, `proces.ts`).

### Co możesz zmieniać sam

- Pliki w `src/content/**` (dopisywanie i edycja wpisów, podstron lokalnych, realizacji, FAQ, title/opis/treści).
- `src/config/company.ts` (dane kontaktowe) oraz teksty w pozostałych plikach `src/config/`.

### Czego NIE ruszasz bez PR i akceptacji

- Komponenty (`src/components/**`), layouty (`src/layouts/**`), style/tokeny (`src/styles/**`), `astro.config.mjs`, skrypty (`scripts/`), CI (`.github/`), pliki wdrożeniowe (`deploy/`).

### Zasady copy (twarde)

- Przekaz **ogólnopolski/zdalny**. Śląsk, Małopolska, Katowice i Kraków to tylko lokalne SEO (podstrony `/lokalnie`), NIE granica obsługi.
- **Bez AI-slopu**: zero spacjowanych myślników „—". Krótkie, zróżnicowane zdania. Zakresy i czasy z dywizem („2-4 tygodnie"). Tytuły stron z „|".
- **Bez widocznych placeholderów** na stronie. Brakuje danych → zapytaj właściciela albo przyjmij rozsądne założenie i zaznacz to poza stroną.
- **Ceny tylko z tabeli**: strony od 1999 zł (prosta wizytówka 1999 zł stała cena), automatyzacje od 300 zł, aplikacje zawsze „wycena indywidualna" (bez kwoty). Opieka strony od 89 zł/mc (z hostingiem). Reszta: „wycena indywidualna".
- **Nie wymyślaj faktów** (klientów, opinii, logotypów, liczb typu „50+ projektów"). Realizacje bez prawdziwego wdrożenia oznaczaj jako `koncept`/`demo`.
- **Zakaz konkurencji**: nie oferuj voicebotów ani callbotów; nie wymieniaj firm, dla których Kacper pracował.
- Zwracaj się do klienta na „Ty". Każda strona: jeden `<h1>`, jedno główne CTA.

### Checklista przed commitem

1. `npm run check` przechodzi na zielono (astro check + prettier + build + seo-lint + link-check).
2. `grep -R '—\|–' src/content src/components` nic nie zwraca (brak myślników w treści).
3. Brak `[[DO UZUPEŁNIENIA]]` w treści renderowanej.
4. Nowe strony: `title` ≤ 60 znaków, `opis` ≤ 160, jeden `<h1>`.
