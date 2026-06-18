/**
 * Helper for building demo Unsplash URLs at a consistent size/quality.
 * When real photography lands, replace the data-file values with paths
 * like "/images/hero.jpg" and this helper can be removed.
 */
export function photo(id: string, width = 1200): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=70`;
}
