import { buyingGuides, guideDate } from '@/lib/buying-guide-data'
import { baseUrl, mainPages, beautyPages, coffeePages, wfhPages, booksPages } from '@/lib/sitemap-data'
import legacyRedirects from '@/lib/legacy-redirects.json'
import noindexPaths from '@/lib/noindex-paths.json'

// RSS feed of the newest and most recently updated guides, so feed readers,
// aggregators and search engines can find changes without a sitemap crawl.
// Only guides that are listed in the sitemaps (indexable, not redirected) are included.

const FEED_SIZE = 50

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function rfc822(date: string) {
  const parsed = new Date(`${date}T12:00:00Z`)
  return Number.isNaN(parsed.getTime()) ? new Date(`${guideDate}T12:00:00Z`).toUTCString() : parsed.toUTCString()
}

export const dynamic = 'force-static'

export async function GET() {
  const listed = new Set(
    [...mainPages, ...beautyPages, ...coffeePages, ...wfhPages, ...booksPages].map((entry) => entry.url)
  )
  const seen = new Set<string>()
  const items = buyingGuides
    .map((guide) => {
      const path = guide.path ?? `/${guide.silo}/${guide.slug}`
      return { guide, path, url: `${baseUrl}${path}`, date: guide.date ?? guide.publishedDate ?? guideDate }
    })
    .filter(({ path, url }) => {
      if (seen.has(url) || !listed.has(url)) return false
      if (path in legacyRedirects || (noindexPaths as string[]).includes(path)) return false
      seen.add(url)
      return true
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, FEED_SIZE)

  const lastBuild = items[0]?.date ?? guideDate
  const body = items
    .map(
      ({ guide, url, date }) =>
        `<item><title>${escapeXml(guide.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${escapeXml(guide.description)}</description><pubDate>${rfc822(date)}</pubDate></item>`
    )
    .join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>BestPickZone: new and updated guides</title><link>${baseUrl}</link><description>The newest and most recently updated BestPickZone buying guides and reading lists, by Casey Rowan.</description><language>en-us</language><lastBuildDate>${rfc822(lastBuild)}</lastBuildDate><atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml"/>${body}</channel></rss>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600',
    },
  })
}
