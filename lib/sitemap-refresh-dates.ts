import fs from 'node:fs'
import path from 'node:path'

import type { SitemapEntry } from './sitemap-data'

// Server-only (reads a file). The page refresh routine logs every page it improves in
// ops/page-refresh-log.md ("date | path | improved | note"). Use that date as the
// sitemap lastmod when it is newer than the date in the page lists, so a refreshed
// page always tells search engines it changed, even if its list date was not bumped.
let cache: Map<string, string> | null = null

function refreshDates() {
  if (cache) return cache
  cache = new Map()
  try {
    const log = fs.readFileSync(path.join(process.cwd(), 'ops/page-refresh-log.md'), 'utf8')
    for (const line of log.split('\n')) {
      const [date, pagePath, action] = line.split('|').map((part) => part.trim())
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date ?? '') || action !== 'improved' || !pagePath?.startsWith('/')) continue
      const previous = cache.get(pagePath)
      if (!previous || date > previous) cache.set(pagePath, date)
    }
  } catch {
    // No log in this build: keep the list dates.
  }
  return cache
}

export function withRefreshDates(entries: SitemapEntry[]): SitemapEntry[] {
  const dates = refreshDates()
  if (!dates.size) return entries
  return entries.map((entry) => {
    const refreshed = dates.get(new URL(entry.url).pathname)
    return refreshed && refreshed > entry.lastModified ? { ...entry, lastModified: refreshed } : entry
  })
}
