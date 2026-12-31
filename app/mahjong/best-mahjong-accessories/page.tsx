import fs from 'node:fs'
import path from 'node:path'
import ArticleAmazonProducts from '@/components/article/ArticleAmazonProducts'
import QuickPicks, { MobileBuyBar, extractQuickPicks } from '@/components/article/QuickPicks'
import { withSeo } from '@/lib/seo-metadata'
import type { Metadata } from 'next'
import Breadcrumb from '@/components/ui/Breadcrumb'
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd'
import { withArticleMetadataDefaults } from '@/lib/article-metadata'
import { labelAmazonSearchLinks } from '@/lib/amazon-link-labels'

const slug = 'best-mahjong-accessories'
const route = `/mahjong/${slug}`
const url = `https://bestpickzone.com${route}`
const published = '2026-09-19T00:00:00Z'
const updated = '2026-12-31T00:00:00Z'
const title = "Mahjong Accessories: What to Buy First and What Your Set Includes"
const description = "Which mahjong accessories a new American player needs first, which three sets already include them, and the one measurement to take before buying each."
const crumb = "Mahjong Accessories"
const lsaecUrl = 'https://www.amazon.com/dp/B0H767MTHH?tag=bpzmaq-20'
const lsaec = `<div class="my-6 rounded-2xl border border-teal-200 bg-teal-50 p-6" aria-labelledby="lsaec-title" role="group">
<p><strong>Paid affiliate placement</strong></p>
<h3 id="lsaec-title">Lsaec four-piece acrylic racks with pushers</h3>
<p>This is four blue acrylic racks with the pushers already attached. There are no tiles, dice or bag. The usable length and the width of the tile channel are not published in what we could check, so we can't say which tiles fit. Measure your own, times 19, and ask the seller. Skip it if your racks work, or if your tiles are 1 inch wide or more and the seller won't give you a length.</p>
<p>BestPickZone may earn an extra commission from Lsaec through Amazon Creator Connections if you buy an eligible product using this paid link, at no extra cost to you.</p>
<p><a class="amazon-price-button" href="${lsaecUrl}" target="_blank" rel="sponsored noopener noreferrer" data-product-name="Lsaec four-piece acrylic Mahjong racks with pushers (blue)" data-product-category="mahjong" data-affiliate-placement="creator-connections-lsaec-mahjong-accessories">View the Lsaec blue four-piece listing on Amazon</a></p>
</div>`

export const metadata: Metadata = withSeo(withArticleMetadataDefaults({ title: "Mahjong Accessories: Buy First, Skip, or Already Included", description, alternates: { canonical: url }, openGraph: { title, description, url, type: 'article' }, twitter: { card: 'summary_large_image', title, description } }, { category: 'mahjong', publishedTime: published, modifiedTime: updated, section: 'Mahjong', url, tags: ["mahjong accessories", "mahjong card holder", "mahjong line finder", "mahjong racks and pushers"] }), route)

const articleSchema = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, datePublished: published, dateModified: updated, mainEntityOfPage: url, author: { '@type': 'Person', name: 'Casey Rowan', url: 'https://bestpickzone.com/about' }, publisher: { '@type': 'Organization', name: 'BestPickZone' } }

const source = fs.readFileSync(path.join(process.cwd(), `content/${slug}.html`), 'utf8')
const introEnd = source.indexOf('</p>') + 4
const intro = source.slice(0, introEnd)
const quickPicks = extractQuickPicks(source)
const body = labelAmazonSearchLinks(source.slice(introEnd))
  .replace(/<table>/g, '<div role="region" aria-label="Table: scroll sideways to see all columns" tabindex="0" class="mb-8 max-w-full overflow-x-auto"><table class="min-w-[34rem]">')
  .replace(/<\/table>/g, '</table></div>')
  .replace('@@LSAEC@@', () => lsaec)

export default function Page() {
  return <main className="mx-auto max-w-5xl px-4 py-10">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'Mahjong', path: '/mahjong' }, { name: crumb }]} />
    <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Mahjong', href: '/mahjong' }, { label: crumb }]} />
    <article>
      <header className="rounded-[2rem] bg-[linear-gradient(135deg,#12343b,#236a62,#8a5a12)] p-8 text-white">
        <h1 className="text-3xl font-black leading-tight md:text-5xl">{title}</h1>
        <p className="mt-4 rounded-xl bg-white/10 p-4 text-sm leading-6 text-white"><strong>Paid affiliate placement:</strong> This guide includes a Lsaec placement through Amazon Creator Connections. BestPickZone may earn an extra commission if you buy an eligible Lsaec product through our link, at no extra cost to you.</p>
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
