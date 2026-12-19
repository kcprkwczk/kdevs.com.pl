/**
 * Twarde sygnały zaufania pokazywane na stronach usług (tuż przed ceną).
 * Ikony liniowe jako stringi SVG (spójne z resztą sekcji).
 */
export interface Gwarancja {
  tytul: string;
  opis: string;
  ico: string;
}

export const gwarancje: Gwarancja[] = [
  {
    tytul: 'Poprawki do skutku',
    opis: 'Poprawiam w ramach ustalonego zakresu do skutku, bez doliczania po drodze.',
    ico: '<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  },
  {
    tytul: 'Termin na piśmie',
    opis: 'Zakres, cenę i termin dostajesz na piśmie przed startem. Zero niespodzianek.',
    ico: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 3v4M16 3v4M4 11h16M8.5 15.5l2 2 3.5-3.5"/>',
  },
  {
    tytul: 'Wsparcie po starcie',
    opis: 'Po wdrożeniu zostaję w kontakcie i pomagam. Nie znikam po odbiorze.',
    ico: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.6"/><path d="M4.9 4.9l3.6 3.6M15.5 15.5l3.6 3.6M15.5 8.5l3.6-3.6M4.9 19.1l3.6-3.6"/>',
  },
  {
    tytul: 'Umowa i faktura',
    opis: 'Zawsze umowa i faktura. Wszystko formalnie i przejrzyście.',
    ico: '<path d="M12 2l8 3v6c0 5-3.5 8-8 11-4.5-3-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/>',
  },
];
