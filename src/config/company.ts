/**
 * Dane firmy — JEDNO źródło prawdy.
 *
 * Nigdzie indziej nie hardkoduj NIP-u, adresu, telefonu czy e-maila.
 * Wartości w nawiasach [[DO UZUPEŁNIENIA: ...]] to placeholdery do podmiany
 * przez właściciela (zbierane są też w raporcie końcowym).
 */
export const company = {
  // Tożsamość
  marka: 'KDevs',
  nazwaPrawna: '[[DO UZUPEŁNIENIA: pełna nazwa działalności, np. "Kacper Kawczak KDevs"]]',
  wlasciciel: 'Kacper Kawczak',
  stronaOsobista: 'https://kdevs.app',

  // Identyfikatory
  nip: '[[DO UZUPEŁNIENIA: NIP]]',
  regon: '[[DO UZUPEŁNIENIA: REGON (opcjonalnie)]]',

  // Kontakt
  email: '[[DO UZUPEŁNIENIA: adres e-mail kontaktowy]]',
  // Adres, na który mają trafiać zgłoszenia z formularza (jeśli inny niż powyższy).
  emailFormularza: '[[DO UZUPEŁNIENIA: e-mail odbiorcy formularza]]',
  telefon: '[[DO UZUPEŁNIENIA: telefon w formacie do wyświetlenia, np. "+48 600 000 000"]]',
  // Wersja do atrybutu href="tel:" — same cyfry z prefiksem kraju, bez spacji.
  telefonHref: '[[DO UZUPEŁNIENIA: +48600000000]]',

  // Adres / siedziba
  adres: {
    ulica: '[[DO UZUPEŁNIENIA: ulica i numer]]',
    kodPocztowy: '[[DO UZUPEŁNIENIA: kod]]',
    miasto: '[[DO UZUPEŁNIENIA: miasto]]',
    kraj: 'Polska',
  },

  // Obszar działania (dla LocalBusiness / areaServed)
  obszarDzialania: ['Śląsk', 'Małopolska', 'Katowice', 'Oświęcim'],

  // Umawianie rozmowy (np. cal.com / Calendly) — opcjonalne
  kalendarz: '[[DO UZUPEŁNIENIA: link do kalendarza rozmów (opcjonalnie)]]',

  // Social / profile zawodowe
  social: {
    github: '[[DO UZUPEŁNIENIA: URL GitHub (opcjonalnie)]]',
    linkedin: 'https://www.linkedin.com/in/kacper-kawczak-864448247/',
  },

  // Godziny kontaktu (opcjonalnie, dla LocalBusiness)
  godziny: '[[DO UZUPEŁNIENIA: godziny kontaktu, np. "Pn–Pt 9:00–17:00"]]',
} as const;

export type Company = typeof company;
