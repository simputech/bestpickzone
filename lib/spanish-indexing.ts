// Dec 22, 2026: the Spanish section (/es) drew no search impressions and Google left its
// pages "crawled, currently not indexed". The pages stay up for readers, but they are
// served with noindex, left out of the sitemap, and dropped from English hreflang links.
// Set to true to return the section to search.
export const SPANISH_SECTION_INDEXED = false

export function isSpanishPath(path: string) {
  return path === '/es' || path.startsWith('/es/')
}
