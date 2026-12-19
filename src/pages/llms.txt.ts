import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../config/site';
import { company } from '../config/company';

export const prerender = true;

const abs = (sciezka: string) => `${site.url}${sciezka}`;

export const GET: APIRoute = async () => {
  const [uslugi, realizacje, blog, lokalne] = await Promise.all([
    getCollection('uslugi', ({ data }) => !data.draft),
    getCollection('realizacje', ({ data }) => !data.draft),
    getCollection('blog', ({ data }) => !data.draft),
    getCollection('lokalne', ({ data }) => !data.draft && !data.noindex),
  ]);

  uslugi.sort((a, b) => a.data.kolejnosc - b.data.kolejnosc);
  realizacje.sort((a, b) => a.data.kolejnosc - b.data.kolejnosc);
  blog.sort((a, b) => +b.data.pubDate - +a.data.pubDate);
  lokalne.sort((a, b) => a.data.kolejnosc - b.data.kolejnosc);

  const uslugiList = uslugi
    .map((u) => `- [${u.data.title}](${abs(`/${u.id}`)}): ${u.data.tagline} (${u.data.cenaOd})`)
    .join('\n');

  const realizacjeList = realizacje
    .map((r) => `- [${r.data.title}](${abs(`/realizacje/${r.id}`)}): ${r.data.opis}`)
    .join('\n');

  const blogList = blog
    .map((p) => `- [${p.data.title}](${abs(`/blog/${p.id}`)}): ${p.data.opis}`)
    .join('\n');

  const lokalneList = lokalne
    .map((l) => `- [${l.data.title}](${abs(`/lokalnie/${l.id}`)}): ${l.data.opis}`)
    .join('\n');

  const tresc = `# KDevs — strony internetowe, aplikacje i automatyzacje dla firm

> KDevs to jednoosobowa firma Kacpra Kawczaka. Projektuję i wdrażam strony internetowe, aplikacje webowe oraz automatyzacje i AI dla małych i średnich firm. Pracuję zdalnie z firmami w całej Polsce, bezpośrednio, bez pośredników, zawsze na umowę i fakturę.

Najważniejsze fakty:
- Właściciel i jedyny wykonawca: Kacper Kawczak. Komercyjne doświadczenie z software house'ów, projekty dla większych firm.
- Zakres usług: strony internetowe (od 1999 zł), aplikacje webowe (wycena indywidualna), automatyzacje i AI (od 300 zł).
- Strony buduję na WordPressie, Webflow, Shopify albo na własnym, szybkim kodzie. Technologię dobieram pod cel klienta.
- Klient sam edytuje treści w panelu, a kod i domena należą do niego od pierwszego dnia.
- Gwarancje: poprawki do skutku w ustalonym zakresie, termin na piśmie, wsparcie po starcie, zawsze umowa i faktura.
- Zasięg: cała Polska, zdalnie. Region (Śląsk, Małopolska, Katowice, Kraków) to tylko lokalne SEO, nie granica obsługi.

## Usługi
${uslugiList}

## Jak pracuję
- [Jak pracuję](${abs('/jak-pracuje')}): proces współpracy krok po kroku, od pierwszej rozmowy po opiekę, z czasami i tym, co dostajesz na każdym etapie.
- [Kto za tym stoi](${abs('/kto-za-tym-stoi')}): o Kacprze Kawczaku, założycielu KDevs.

## Realizacje
${realizacjeList}

## Blog
${blogList}

## Obsługiwane miasta (lokalne SEO)
${lokalneList}

## Kontakt
- Strona: ${site.url}
- E-mail: ${company.email}
- Telefon: ${company.telefon}
- LinkedIn: ${company.social.linkedin}
- Projekty i portfolio: ${company.stronaOsobista}
`;

  return new Response(tresc, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
