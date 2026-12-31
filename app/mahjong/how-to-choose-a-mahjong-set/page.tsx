import fs from 'node:fs'
import path from 'node:path'
import { withSeo } from '@/lib/seo-metadata'
import type { Metadata } from 'next'
import Breadcrumb from '@/components/ui/Breadcrumb'
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd'
import { withArticleMetadataDefaults } from '@/lib/article-metadata'
import { verifiedAmazonProductUrl } from '@/lib/amazon-verified-asins'

const url = 'https://bestpickzone.com/mahjong/how-to-choose-a-mahjong-set'
const updated = '2026-10-31T00:00:00Z'
const published = '2026-09-19T00:00:00Z'
const title = 'One Mahjong Set for American, Chinese and Riichi? Tile Chart'
const description = 'Tile counts for American, Chinese, Taiwanese and riichi mahjong, and a chart showing which games the set you own can play and which tiles to add or remove.'
const tag = 'bpzmaq-20'
const amazon = (query: string) => verifiedAmazonProductUrl(query, tag) ?? `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${tag}`
const button = (query: string, label: string) => `<p><a class="amazon-price-button" href="${amazon(query).replace(/&/g, '&amp;')}" target="_blank" rel="noopener noreferrer sponsored" data-product-name="${query}">${label}</a></p>`

export const metadata: Metadata = withSeo(withArticleMetadataDefaults({ title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: 'article' }, twitter: { card: 'summary_large_image', title, description } }, { category: 'mahjong', publishedTime: published, modifiedTime: updated, section: 'Mahjong', url, tags: ['one mahjong set for American and Chinese', 'mahjong tile count', 'riichi mahjong set', 'American mahjong set'] }), '/mahjong/how-to-choose-a-mahjong-set')

const articleSchema = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, datePublished: published, dateModified: updated, mainEntityOfPage: url, author: { '@type': 'Person', name: 'Casey Rowan', url: 'https://bestpickzone.com/about' }, publisher: { '@type': 'Organization', name: 'BestPickZone' } }

const body = fs.readFileSync(path.join(process.cwd(), 'content/how-to-choose-a-mahjong-set.html'), 'utf8')
  .replace(/<table>/g, '<div role="region" aria-label="Table: scroll sideways to see all columns" tabindex="0" class="mb-8 max-w-full overflow-x-auto"><table class="min-w-[34rem]">')
  .replace(/<\/table>/g, '</table></div>')
  .replace('@@AMER@@', button('Linda Li American Mahjong Set 166 White Tiles 4 Racks Pushers Carrying Bag', 'Search Amazon for 166-tile American sets'))
  .replace('@@RII@@', button('Japanese Riichi Mahjong Set 136 Tiles', 'Search Amazon for riichi sets'))
  .replace('@@CHI@@', button('Chinese Mahjong Set 144 Tiles with Numbers', 'Search Amazon for Chinese sets'))

export default function HowToChooseAMahjongSetPage() {
  return <main className="mx-auto max-w-5xl px-4 py-10">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'Mahjong', path: '/mahjong' }, { name: 'One Set for Every Mahjong Game' }]} />
    <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Mahjong', href: '/mahjong' }, { label: 'One Set for Every Mahjong Game' }]} />
    <article>
      <header className="rounded-[2rem] bg-[linear-gradient(135deg,#12343b,#236a62,#8a5a12)] p-8 text-white">
        <h1 className="text-3xl font-black leading-tight md:text-5xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-teal-50">Yes, if the set is American. A 152-tile American set holds every tile the Chinese and riichi games need, so you take out the jokers for Chinese and the jokers and flowers for riichi. It does not work the other way round. A Chinese or riichi set has no jokers, and American mahjong needs eight.</p>
        <p className="mt-5 text-sm leading-6 text-teal-50">Affiliate disclosure: As an Amazon Associate, BestPickZone earns from qualifying purchases. Amazon links may earn us a commission at no extra cost to you.</p>
      </header>
      <div className="comparison-html mt-7 rounded-[2rem] border border-gray-200 bg-white p-5 shadow-sm md:p-8" dangerouslySetInnerHTML={{ __html: body }} />
    </article>
  </main>
}
