import Link from 'next/link'
import { SITE_AUTHOR_NAME, siteAuthorSchema } from '@/lib/site-author'
import ArticleAmazonProducts from './ArticleAmazonProducts'
import QuickPicks, { MobileBuyBar, extractQuickPicks } from './QuickPicks'
import PrintableOfferCard, { PrintableBuyBar } from './PrintableOfferCard'
import { getPrintableOffer } from '@/lib/printable-offers'
import { fitSmallTables } from '@/lib/small-tables'
import CreamiModelLookup from './CreamiModelLookup'
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd'
import { getBuyingGuide, guideDate } from '@/lib/buying-guides'

export default function ResearchedBuyingGuide({ slug }: { slug: string }) {
  const g = getBuyingGuide(slug)
  const printable = getPrintableOffer(g.slug)
  const introEnd = g.bodyHtml.indexOf('</p>') + 4
  const intro = g.bodyHtml.slice(0, introEnd)
  // Keep wide comparison columns inside a labeled, keyboard-scrollable region.
  // Give each section heading an id so readers (and Google) can jump to it.
  const toc: { id: string; text: string }[] = []
  const usedIds = new Set<string>()
  const withIds = g.bodyHtml.slice(introEnd).replace(/<h2>([\s\S]*?)<\/h2>/g, (_m, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, '’').replace(/&quot;/g, '"').trim()
    let id = text.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'section'
    while (usedIds.has(id)) id += '-2'
    usedIds.add(id)
    toc.push({ id, text })
    return `<h2 id="${id}" class="scroll-mt-24">${inner}</h2>`
  })
  const body = fitSmallTables(withIds, g.path ?? `/${g.silo}/${g.slug}`).replace(/<table>/g, '<p class="text-sm text-gray-600 sm:hidden">Swipe or scroll the table to see all columns.</p><div role="region" aria-label="Comparison table: scroll horizontally to see all columns" tabindex="0" class="mb-8 max-w-full overflow-x-auto rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700"><table class="min-w-[36rem]">').replace(/(?<!<!--fit-->)<\/table>/g, '</table></div>').replace(/<!--fit-->/g, '')
  const label = { mahjong: 'Mahjong', coffee: 'Coffee', wfh: 'Work From Home', books: 'Books', 'home-kitchen': 'Home & Kitchen', tech: 'Tech & Electronics' }[g.silo]
  const articlePath = g.path ?? `/${g.silo}/${g.slug}`
  const picks = g.affiliate === 'ebay' ? [] : extractQuickPicks(g.bodyHtml)
  const authorPage = articlePath.startsWith('/books/authors/')
  const genrePage = articlePath.startsWith('/books/genre-fiction/')
  const bookSection = authorPage ? { name: 'Authors', path: '/books/authors' } : genrePage ? { name: 'Genre Fiction', path: '/books/genre-fiction' } : [
    { name: 'Kids & Young Adult', path: '/books/kids-and-ya' },
    { name: 'Reader Picks', path: '/books/reader-picks' },
    { name: 'Self-Help', path: '/books/self-help' },
  ].find(section => articlePath.startsWith(`${section.path}/`))
  const url = `https://bestpickzone.com${articlePath}`
  const schema = { '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.description, datePublished: g.publishedDate ?? g.date ?? guideDate, dateModified: g.date ?? guideDate, mainEntityOfPage: url, author: siteAuthorSchema, publisher: { '@type': 'Organization', name: 'BestPickZone', url: 'https://bestpickzone.com' } }
  return <main className="mx-auto max-w-5xl px-4 py-10">
    <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: label, path: `/${g.silo}` }, ...(bookSection ? [bookSection] : []), { name: g.title }]} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-600"><Link href="/">Home</Link> / <Link href={`/${g.silo}`}>{label}</Link>{bookSection && <> / <Link href={bookSection.path}>{bookSection.name}</Link></>}</nav>
    <article>
      <header className="rounded-[2rem] bg-gradient-to-br from-slate-950 via-teal-950 to-teal-800 p-6 text-white md:p-9">
        <p className="text-sm font-bold uppercase tracking-widest text-amber-200">{printable ? `Printable PDF · ${printable.pages} pages` : 'BestPickZone buying guide'}</p>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">{g.title}</h1>
        <p className="mt-5 text-sm leading-6 text-teal-50">{g.affiliate === 'ebay' ? 'Affiliate disclosure: BestPickZone may earn a commission from qualifying purchases through eBay partner links, at no extra cost to you.' : 'Affiliate disclosure: As an Amazon Associate, BestPickZone earns from qualifying purchases. Amazon links may earn us a commission at no extra cost to you.'}</p>
        <p className="mt-3 text-sm text-teal-100">By <Link href="/about" className="underline">{SITE_AUTHOR_NAME}</Link> • {g.publishedDate ? 'Updated' : 'Published'} {new Date(`${g.date ?? guideDate}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}{printable ? ' • Sold by BestPickZone' : ''}</p>
      </header>
      {printable && <PrintableOfferCard offer={printable} />}
      <div className="comparison-html mt-7 rounded-2xl border border-teal-100 bg-teal-50 p-6 text-lg" dangerouslySetInnerHTML={{ __html: intro }} />
      {g.slug === 'ninja-creami-containers-compatibility' && <CreamiModelLookup />}
      {g.affiliate !== 'ebay' && <QuickPicks picks={picks} slug={g.slug} />}
      {toc.length >= 4 && <nav aria-label="On this page" className="my-7 rounded-2xl border border-gray-200 bg-white p-5"><p className="text-sm font-bold uppercase tracking-wider text-teal-800">On this page</p><ol className="mt-3 grid gap-2 text-sm sm:grid-cols-2">{toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="text-teal-800 underline underline-offset-2 hover:text-teal-600">{t.text}</a></li>)}</ol></nav>}
      {g.visual.length > 0 && <figure aria-label="Buying decision sequence" className="my-7 grid gap-3 sm:grid-cols-3">{g.visual.map((text, i) => <div key={text} className="rounded-2xl border border-amber-200 bg-amber-50 p-5"><span className="text-2xl font-black text-amber-700">0{i + 1}</span><p className="mt-2 font-semibold text-slate-900">{text}</p></div>)}</figure>}
      <div className="comparison-html rounded-[2rem] border border-gray-200 bg-white p-5 shadow-sm md:p-8" dangerouslySetInnerHTML={{ __html: body }} />
      {g.affiliate !== 'ebay' && <ArticleAmazonProducts path={articlePath} />}
      {printable ? <PrintableBuyBar offer={printable} /> : g.affiliate !== 'ebay' && picks.length >= 2 && <MobileBuyBar pick={picks[0]} slug={g.slug} />}
    </article>
  </main>
}
