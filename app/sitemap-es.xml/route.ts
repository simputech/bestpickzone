import { buildSitemapXml } from '@/lib/sitemap-data'
import { getSpanishSitemapEntries } from '@/lib/spanish-site-data'
import { SPANISH_SECTION_INDEXED } from '@/lib/spanish-indexing'

export async function GET() {
  return new Response(buildSitemapXml(SPANISH_SECTION_INDEXED ? getSpanishSitemapEntries() : []), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  })
}
