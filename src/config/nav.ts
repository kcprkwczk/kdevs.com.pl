/**
 * Nawigacja strony — źródło prawdy dla menu i stopki.
 */
export interface NavItem {
  label: string;
  href: string;
}

// Główne menu (nagłówek).
export const mainNav: NavItem[] = [
  { label: 'Strony internetowe', href: '/strony-internetowe' },
  { label: 'Aplikacje', href: '/aplikacje' },
  { label: 'Automatyzacje', href: '/automatyzacje' },
  { label: 'Realizacje', href: '/realizacje' },
  { label: 'Jak pracuję', href: '/jak-pracuje' },
  { label: 'Blog', href: '/blog' },
];

// Główne wezwanie do działania (powtórzone w nagłówku i na dole stron).
export const primaryCta: NavItem = { label: 'Bezpłatna rozmowa', href: '/kontakt' };

// Grupy linków w stopce.
export const footerNav: { tytul: string; items: NavItem[] }[] = [
  {
    tytul: 'Usługi',
    items: [
      { label: 'Strony internetowe', href: '/strony-internetowe' },
      { label: 'Aplikacje webowe', href: '/aplikacje' },
      { label: 'Automatyzacje i AI', href: '/automatyzacje' },
    ],
  },
  {
    tytul: 'Firma',
    items: [
      { label: 'Jak pracuję', href: '/jak-pracuje' },
      { label: 'Kto za tym stoi', href: '/kto-za-tym-stoi' },
      { label: 'Realizacje', href: '/realizacje' },
      { label: 'Blog', href: '/blog' },
    ],
  },
  {
    tytul: 'Kontakt',
    items: [
      { label: 'Napisz do mnie', href: '/kontakt' },
      { label: 'Polityka prywatności', href: '/polityka-prywatnosci' },
    ],
  },
];
