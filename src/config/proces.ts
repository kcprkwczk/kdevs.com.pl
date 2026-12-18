/**
 * Proces współpracy. Jedno źródło prawdy.
 * Używane na stronie głównej (skrót) i na podstronie /jak-pracuje (pełna wersja).
 */
export interface KrokProcesu {
  tytul: string;
  opis: string;
  /** Orientacyjny czas etapu. */
  czas: string;
  /** Co masz w ręku po tym etapie. */
  dostajesz: string;
  /** Rozwinięcie na podstronie /jak-pracuje. */
  szczegoly?: string;
}

export const proces: KrokProcesu[] = [
  {
    tytul: 'Rozmowa',
    czas: '30-60 min',
    opis: 'Bezpłatnie. Słucham, co ma dawać projekt, i mówię wprost, czy i jak da się to zrobić.',
    dostajesz: 'Szczerą odpowiedź, czy warto i od czego zacząć',
    szczegoly:
      'Krótka rozmowa online albo telefon. Pytam o Twój biznes, cel i budżet. Jeśli czegoś nie warto robić, powiem to wprost, zamiast sprzedawać Ci coś na siłę.',
  },
  {
    tytul: 'Wycena',
    czas: '1-2 dni',
    opis: 'Dostajesz konkretny zakres, cenę i termin na piśmie. Zero niespodzianek później.',
    dostajesz: 'Zakres, cenę i termin na piśmie',
    szczegoly:
      'Spisuję, co dokładnie robię, za ile i do kiedy. Wiesz, co dostajesz, zanim cokolwiek zaczniemy, i akceptujesz to przed startem.',
  },
  {
    tytul: 'Realizacja',
    czas: 'zależnie od projektu',
    opis: 'Buduję i pokazuję postępy na bieżąco. Widzisz podgląd, nie czekasz w ciemno.',
    dostajesz: 'Podgląd i wpływ na projekt na każdym etapie',
    szczegoly:
      'Pracuję etapami i udostępniam podgląd, żebyś mógł reagować po drodze. Bez znikania na miesiąc i bez niespodzianki na końcu.',
  },
  {
    tytul: 'Wdrożenie',
    czas: '1-2 dni',
    opis: 'Uruchamiam, konfiguruję domenę i pokazuję, jak wszystkiego używać.',
    dostajesz: 'Działający projekt, wszystkie dostępy i szkolenie',
    szczegoly:
      'Publikuję projekt, podpinam domenę i analitykę, przekazuję dostęp i tłumaczę obsługę panelu, żebyś nie był ode mnie zależny.',
  },
  {
    tytul: 'Opieka',
    czas: 'na bieżąco',
    opis: 'Zostaję w kontakcie. Poprawki, pytania, rozwój. Rozmawiasz ze mną, nie z działem.',
    dostajesz: 'Stały kontakt i możliwość dalszego rozwoju',
    szczegoly:
      'Po starcie możemy umówić stałą opiekę albo rozliczać prace w miarę potrzeb. Projekt może rosnąć razem z firmą.',
  },
];
