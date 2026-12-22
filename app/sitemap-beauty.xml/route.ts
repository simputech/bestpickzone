import { beautyPages, buildSitemapXml } from '@/lib/sitemap-data'
import { withRefreshDates } from '@/lib/sitemap-refresh-dates'

export async function GET() {
  return new Response(buildSitemapXml(withRefreshDates(beautyPages)), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  })
}
