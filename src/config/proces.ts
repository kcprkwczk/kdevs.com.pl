/**
 * Proces współpracy. Jedno źródło prawdy.
 * Używane na stronie głównej (skrót) i na podstronie /jak-pracuje (pełna wersja).
 */
export interface KrokProcesu {
  tytul: string;
  opis: string;
  /** Rozwinięcie na podstronie /jak-pracuje. */
  szczegoly?: string;
}

export const proces: KrokProcesu[] = [
  {
    tytul: 'Rozmowa',
    opis: 'Bezpłatnie. Słucham, co ma dawać projekt, i mówię wprost, czy i jak da się to zrobić.',
    szczegoly:
      'Krótka rozmowa online albo telefon. Pytam o Twój biznes, cel i budżet. Jeśli czegoś nie warto robić, powiem to wprost, zamiast sprzedawać Ci coś na siłę.',
  },
  {
    tytul: 'Wycena',
    opis: 'Dostajesz konkretny zakres, cenę i termin na piśmie. Zero niespodzianek później.',
    szczegoly:
      'Spisuję, co dokładnie robię, za ile i do kiedy. Wiesz, co dostajesz, zanim cokolwiek zaczniemy, i akceptujesz to przed startem.',
  },
  {
    tytul: 'Realizacja',
    opis: 'Buduję i pokazuję postępy na bieżąco. Widzisz podgląd, nie czekasz w ciemno.',
    szczegoly:
      'Pracuję etapami i udostępniam podgląd, żebyś mógł reagować po drodze. Bez znikania na miesiąc i bez niespodzianki na końcu.',
  },
  {
    tytul: 'Wdrożenie',
    opis: 'Uruchamiam, konfiguruję domenę i pokazuję, jak wszystkiego używać.',
    szczegoly:
      'Publikuję projekt, podpinam domenę i analitykę, przekazuję dostęp i tłumaczę obsługę panelu, żebyś nie był ode mnie zależny.',
  },
  {
    tytul: 'Opieka',
    opis: 'Zostaję w kontakcie. Poprawki, pytania, rozwój. Rozmawiasz ze mną, nie z działem.',
    szczegoly:
      'Po starcie możemy umówić stałą opiekę albo rozliczać prace w miarę potrzeb. Projekt może rosnąć razem z firmą.',
  },
];
