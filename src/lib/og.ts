/** Klucz obrazka OG z ścieżki: "/" → "home", "/blog/foo" → "blog--foo". */
export function ogKey(pathname: string): string {
  const p = pathname.replace(/^\/+|\/+$/g, '');
  return p === '' ? 'home' : p.replace(/\//g, '--');
}

/** Ścieżka do wygenerowanego obrazka OG dla danej strony. */
export function ogImagePath(pathname: string): string {
  return `/open-graph/${ogKey(pathname)}.png`;
}
