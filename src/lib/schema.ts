/**
 * Buildery JSON-LD (schema.org). Zwracają zwykłe obiekty do wstrzyknięcia
 * w <script type="application/ld+json">. Dane pochodzą z config/company + site.
 */
import { company } from '../config/company';
import { site } from '../config/site';

type Json = Record<string, unknown>;

const ready = (v: string) => !v.startsWith('[[');
const abs = (sciezka: string) => new URL(sciezka, site.url).href;

const ORG_ID = `${site.url}/#organizacja`;

/** Organization + LocalBusiness (emitowane na każdej stronie). */
export function organizacja(): Json {
  const sameAs = [company.stronaOsobista, company.social.linkedin, company.social.github].filter(
    (u) => ready(u),
  );

  const adres =
    ready(company.adres.miasto) && ready(company.adres.ulica)
      ? {
          '@type': 'PostalAddress',
          streetAddress: company.adres.ulica,
          postalCode: ready(company.adres.kodPocztowy) ? company.adres.kodPocztowy : undefined,
          addressLocality: company.adres.miasto,
          addressCountry: 'PL',
        }
      : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: company.marka,
    ...(ready(company.nazwaPrawna) ? { legalName: company.nazwaPrawna } : {}),
    url: site.url,
    image: abs('/favicon.svg'),
    logo: abs('/favicon.svg'),
    description: site.description,
    priceRange: 'od 300 zł',
    ...(ready(company.nip) ? { vatID: `PL${company.nip}`, taxID: company.nip } : {}),
    areaServed: ['Polska', ...company.obszarDzialania],
    sameAs,
    founder: {
      '@type': 'Person',
      name: company.wlasciciel,
      url: company.stronaOsobista,
    },
    ...(adres ? { address: adres } : {}),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: ready(company.email) ? company.email : undefined,
      telephone: ready(company.telefonHref) ? company.telefonHref : undefined,
      areaServed: 'PL',
      availableLanguage: 'Polish',
    },
  };
}

/** WebSite (emitowane na każdej stronie). */
export function stronaWww(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
    inLanguage: 'pl-PL',
    publisher: { '@id': ORG_ID },
  };
}

/** Service dla strony usługi. */
export function serwis(opts: {
  nazwa: string;
  opis: string;
  cenaOd: string;
  sciezka: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: opts.nazwa,
    name: opts.nazwa,
    description: opts.opis,
    url: abs(opts.sciezka),
    provider: { '@id': ORG_ID },
    areaServed: ['Polska', ...company.obszarDzialania],
    offers: {
      '@type': 'Offer',
      priceCurrency: 'PLN',
      price: opts.cenaOd.replace(/[^0-9]/g, ''),
      description: opts.cenaOd,
      availability: 'https://schema.org/InStock',
    },
  };
}

/** FAQPage z listy pytań i odpowiedzi. */
/** Usługa lokalna — Service z zasięgiem na konkretne miasto/region (lokalne SEO). */
export function uslugaLokalna(opts: {
  miasto: string;
  region?: string;
  obszar?: string[];
  opis: string;
  sciezka: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Strony, aplikacje i automatyzacje dla firm z ${opts.miasto}`,
    description: opts.opis,
    serviceType: 'Tworzenie stron internetowych, aplikacji webowych i automatyzacji',
    provider: { '@id': ORG_ID },
    areaServed: [
      { '@type': 'City', name: opts.miasto },
      ...(opts.region ? [{ '@type': 'AdministrativeArea', name: opts.region }] : []),
      ...(opts.obszar ?? []).map((n) => ({ '@type': 'City', name: n })),
    ],
    url: abs(opts.sciezka),
  };
}

export function faqPage(items: { pytanie: string; odpowiedz: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.pytanie,
      acceptedAnswer: { '@type': 'Answer', text: i.odpowiedz },
    })),
  };
}

/** BlogPosting dla wpisu bloga. */
export function blogPosting(opts: {
  tytul: string;
  opis: string;
  sciezka: string;
  dataPub: Date;
  dataMod?: Date;
  autor: string;
  obraz: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: opts.tytul.slice(0, 110),
    description: opts.opis,
    url: abs(opts.sciezka),
    mainEntityOfPage: abs(opts.sciezka),
    image: opts.obraz,
    datePublished: opts.dataPub.toISOString(),
    dateModified: (opts.dataMod ?? opts.dataPub).toISOString(),
    author: { '@type': 'Person', name: opts.autor, url: company.stronaOsobista },
    publisher: { '@id': ORG_ID },
  };
}

/** BreadcrumbList z pozycji [{ nazwa, sciezka }]. Ostatni bez `item`. */
export function okruszki(items: { nazwa: string; sciezka?: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.nazwa,
      ...(it.sciezka ? { item: abs(it.sciezka) } : {}),
    })),
  };
}
