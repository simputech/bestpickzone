import fs from 'node:fs'
import path from 'node:path'
import ArticleAmazonProducts from '@/components/article/ArticleAmazonProducts'
import QuickPicks, { MobileBuyBar, extractQuickPicks } from '@/components/article/QuickPicks'
import { withSeo } from '@/lib/seo-metadata'
import type { Metadata } from 'next'
import Breadcrumb from '@/components/ui/Breadcrumb'
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd'
import ItemListJsonLd from '@/components/seo/ItemListJsonLd'
import { withArticleMetadataDefaults } from '@/lib/article-metadata'
import { labelAmazonSearchLinks } from '@/lib/amazon-link-labels'

const slug = 'best-travel-mahjong-sets'
const route = `/mahjong/${slug}`
const url = `https://bestpickzone.com${route}`
const published = '2026-09-19T00:00:00Z'
const updated = '2026-12-31T00:00:00Z'
const title = "Travel Mahjong Sets Compared by Weight, Tile Size and Table Space"
const description = "American travel mahjong sets from 2.13 to 9.9 pounds, with tile sizes, stock, airline bag fit and a drawing of the table space each kind of game needs."
const crumb = "Travel Mahjong Sets"
const picks = ["Yellow Mountain Imports Inkstone FX-AM008-A", "Yellow Mountain Imports Classic Mini US-AF020-C", "Linda Li Blue Paisley MJPAIS-BLUE"]

export const metadata: Metadata = withSeo(withArticleMetadataDefaults({ title: "Travel Mahjong Sets: Weight, Tile Size and Table Space", description, alternates: { canonical: url }, openGraph: { title, description, url, type: 'article' }, twitter: { card: 'summary_large_image', title, description } }, { category: 'mahjong', publishedTime: published, modifiedTime: updated, section: 'Mahjong', url, tags: ["travel mahjong set", "mini American mahjong set", "mahjong set weight", "mahjong on a plane"] }), route)

const articleSchema = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, datePublished: published, dateModified: updated, mainEntityOfPage: url, author: { '@type': 'Person', name: 'Casey Rowan', url: 'https://bestpickzone.com/about' }, publisher: { '@type': 'Organization', name: 'BestPickZone' } }

const source = fs.readFileSync(path.join(process.cwd(), `content/${slug}.html`), 'utf8')
const introEnd = source.indexOf('</p>') + 4
const intro = source.slice(0, introEnd)
const quickPicks = extractQuickPicks(source)
const body = labelAmazonSearchLinks(source.slice(introEnd))
  .replace(/<table>/g, '<div role="region" aria-label="Table: scroll sideways to see all columns" tabindex="0" class="mb-8 max-w-full overflow-x-auto"><table class="min-w-[34rem]">')
  .replace(/<\/table>/g, '</table></div>')

export default function Page() {
  return <main className="mx-auto max-w-5xl px-4 py-10">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'Mahjong', path: '/mahjong' }, { name: crumb }]} />
    <ItemListJsonLd name={title} items={picks.map((name, index) => ({ name, path: `${route}#pick-${index + 1}` }))} />
    <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Mahjong', href: '/mahjong' }, { label: crumb }]} />
    <article>
      <header className="rounded-[2rem] bg-[linear-gradient(135deg,#12343b,#236a62,#8a5a12)] p-8 text-white">
        <h1 className="text-3xl font-black leading-tight md:text-5xl">{title}</h1>
        <p className="mt-5 text-sm leading-6 text-teal-50">Affiliate disclosure: As an Amazon Associate, BestPickZone earns from qualifying purchases. Amazon links may earn us a commission at no extra cost to you.</p>
      </header>
      <div className="comparison-html mt-7 rounded-2xl border border-teal-100 bg-teal-50 p-6 text-lg" dangerouslySetInnerHTML={{ __html: intro }} />
      <QuickPicks picks={quickPicks} slug={slug} />
      <div className="comparison-html mt-7 rounded-[2rem] border border-gray-200 bg-white p-5 shadow-sm md:p-8" dangerouslySetInnerHTML={{ __html: body }} />
      <ArticleAmazonProducts path={route} />
      <MobileBuyBar pick={quickPicks[0]} slug={slug} />
    </article>
  </main>
}
