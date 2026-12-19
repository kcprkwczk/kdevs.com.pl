/**
 * Domyślne sygnały zaufania dla stron usług (gdy MDX nie nadpisuje ich własnymi).
 * Dzięki temu każda zakładka ma pasek faktów i blok „z kim pracujesz", a Hermes
 * może nadpisać je w konkretnej usłudze przez frontmatter.
 */
export const trustStripDomyslny: string[] = [
  'Jedna osoba, Kacper, od rozmowy po start',
  'Kod i dane należą do Ciebie',
  'Zawsze umowa i faktura',
  'Poprawki do skutku',
  'Zdalnie, cała Polska',
];

export const ktoRobiDomyslny =
  'Nie agencja bez twarzy i nie podwykonawca, o którym nic nie wiesz. Jedna osoba, Kacper, z komercyjnym doświadczeniem z software house’ów. Rozmawiasz ze mną od pierwszego telefonu, przez projekt, po start i opiekę. Pracuję zdalnie z firmami w całej Polsce, zawsze na umowę i fakturę. Wiesz, z kim masz do czynienia i kto odbierze telefon, gdy coś będzie potrzebne.';
