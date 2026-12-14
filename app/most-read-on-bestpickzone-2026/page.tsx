import { withSeo } from '@/lib/seo-metadata'
import type { Metadata } from 'next'
import Link from 'next/link'
import { withArticleMetadataDefaults } from '@/lib/article-metadata'
import ItemListJsonLd from '@/components/seo/ItemListJsonLd'
import { SITE_AUTHOR_NAME } from '@/lib/site-author'

const path = '/most-read-on-bestpickzone-2026'
const pageUrl = `https://bestpickzone.com${path}`
const description = 'The BestPickZone guides readers opened most in 2026: which Kindle to buy, the best books of all time, middle grade books, WW2 books, leadership books and more.'

export const metadata: Metadata = withSeo(withArticleMetadataDefaults(
  { title: 'Most Read on BestPickZone in 2026', description, alternates: { canonical: pageUrl }, openGraph: { title: 'Most Read on BestPickZone in 2026', description, url: pageUrl, type: 'website' } },
  { category: 'home-kitchen', metadataType: 'website' }
), path)

// Ordered by page views in Vercel Web Analytics, Jan 1 to Dec 14, 2026 (removed and redirected pages left out).
const items: Array<{ path: string; name: string; note: string }> = [
  { path: '/tech/which-kindle-to-buy', name: 'Which Kindle should you buy?', note: 'Every 2026 Kindle compared by screen, waterproofing and storage.' },
  { path: '/books/authors/best-tana-french-books', name: 'Best Tana French books', note: 'Where to start with the Dublin Murder Squad.' },
  { path: '/books/genre-fiction/best-new-spy-thriller-books-2026', name: 'New spy thrillers of 2026', note: 'The year’s spy novels by tone and pace.' },
  { path: '/books/best-books-of-all-time', name: 'Best books of all time', note: 'Classics you will actually finish.' },
  { path: '/books/best-middle-grade-books', name: 'Best middle grade books', note: 'Holes, Wonder and more by reading fit.' },
  { path: '/tech/best-portable-power-banks', name: 'Best portable power banks', note: 'Capacity, Qi2 and flying rules.' },
  { path: '/books/best-history-books', name: 'Best history books', note: 'Readable history by era.' },
  { path: '/books/best-leadership-books', name: 'Best leadership books', note: 'Pick by the team problem you have.' },
  { path: '/books/best-ww2-books', name: 'Best WW2 books', note: 'Novels, biographies and memoirs.' },
  { path: '/home-kitchen/kitchenaid-pasta-roller-vs-pasta-press', name: 'KitchenAid pasta roller vs pasta press', note: 'Which attachment fits the pasta you make.' },
  { path: '/books/best-books-for-reluctant-readers', name: 'Books for reluctant readers', note: 'Quick, hooky reads for kids.' },
  { path: '/books/best-books-if-you-loved-harry-potter', name: 'Books like Harry Potter', note: 'What to read next.' },
  { path: '/books/stephen-king-vs-dean-koontz', name: 'Stephen King vs Dean Koontz', note: 'Your first book by the kind of fear you want.' },
  { path: '/coffee/best-milk-frothers', name: 'Best milk frothers', note: 'Hot and cold foam at home.' },
]

export default function MostReadPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <ItemListJsonLd name="Most read on BestPickZone in 2026" items={items.map(({ name, path }) => ({ name, path }))} />
      <p className="text-sm font-bold uppercase tracking-widest text-amber-700">2026 in review</p>
      <h1 className="mt-2 text-4xl font-extrabold text-slate-900">Most Read on BestPickZone in 2026</h1>
      <p className="mt-4 text-lg text-gray-700">These are the guides readers opened most this year, in order of page views. Books led the way, with the Kindle guide the single most-read page. By <Link href="/about" className="underline">{SITE_AUTHOR_NAME}</Link>.</p>
      <ol className="mt-8 space-y-3">
        {items.map((item, i) => (
          <li key={item.path} className="flex gap-4 rounded-xl border border-gray-200 bg-white p-4">
            <span className="text-2xl font-black text-amber-600">{i + 1}</span>
            <div><Link href={item.path} className="text-lg font-bold text-teal-800 underline-offset-2 hover:underline">{item.name}</Link><p className="text-gray-600">{item.note}</p></div>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-gray-700">Looking for gifts? See <Link href="/coffee/best-coffee-gear-of-2026" className="underline">the best coffee gear of 2026</Link>, <Link href="/wfh/best-desk-upgrades-of-2026" className="underline">the best desk upgrades of 2026</Link> and <Link href="/books/best-books-we-recommended-in-2026" className="underline">the books we recommended most</Link>.</p>
    </main>
  )
}
