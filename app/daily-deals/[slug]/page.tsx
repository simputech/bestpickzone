import Link from 'next/link'
import { notFound } from 'next/navigation'
import Breadcrumb from '@/components/ui/Breadcrumb'
import { withSeo } from '@/lib/seo-metadata'
import { SITE_AUTHOR_NAME, siteAuthorSchema } from '@/lib/site-author'
import {
  activePicks,
  amazonSearchUrl,
  dealsUpdated,
  formatDealDate,
  getDealCategory,
  liveDealCategories,
  pickUrl,
} from '@/lib/daily-deals'

// Rebuild hourly so picks drop off the day they expire.
export const revalidate = 3600
export const dynamicParams = false

export function generateStaticParams() {
  return liveDealCategories().map((c) => ({ slug: c.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const c = getDealCategory(params.slug)
  if (!c) return {}
  return withSeo({ title: c.seoTitle, description: c.description }, `/daily-deals/${c.slug}`)
}

const linkProps = { target: '_blank', rel: 'sponsored nofollow noopener noreferrer' } as const

export default function Page({ params }: { params: { slug: string } }) {
  const c = getDealCategory(params.slug)
  if (!c || !liveDealCategories().some((x) => x.slug === c.slug)) notFound()
  const picks = activePicks(c.slug)
  const others = liveDealCategories().filter((x) => x.slug !== c.slug)
  const url = `https://bestpickzone.com/daily-deals/${c.slug}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: c.h1,
    description: c.description,
    url,
    dateModified: dealsUpdated,
    author: siteAuthorSchema,
    isPartOf: { '@type': 'WebSite', name: 'BestPickZone', url: 'https://bestpickzone.com' },
  }
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  }
  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Daily deals', href: '/daily-deals' }, { label: c.name }]} />
      <header className="mt-4">
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-800">Daily deals · updated every morning</p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">{c.h1}</h1>
        <p className="mt-3 text-sm text-gray-600">
          Updated <time dateTime={dealsUpdated}>{formatDealDate(dealsUpdated)}</time> by <Link href="/about" className="underline">{SITE_AUTHOR_NAME}</Link>.
          As an Amazon Associate, BestPickZone earns from qualifying purchases.
        </p>
        {c.intro.map((p) => (
          <p key={p.slice(0, 24)} className="mt-4 text-lg leading-relaxed text-gray-800">{p}</p>
        ))}
      </header>

      <section aria-label="Today's picks" className="mt-8 rounded-2xl border-2 border-amber-300 bg-white p-5 shadow-sm md:p-6">
        <h2 className="text-2xl font-extrabold text-slate-900">Today’s picks</h2>
        {picks.length ? (
          <ul className="mt-4 space-y-4">
            {picks.map((p) => (
              <li key={p.name} className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <h3 className="text-lg font-bold text-slate-900">{p.name}</h3>
                <p className="mt-1 text-gray-700">{p.reason}</p>
                <p className="mt-1 text-xs text-gray-600">Checked {formatDealDate(p.foundOn)}. Deals can end early, so confirm the price on Amazon.</p>
                <a {...linkProps} href={pickUrl(p)} data-affiliate-placement={`daily-deals-${c.slug}-pick`} data-product-name={p.name} className="mt-3 inline-flex min-h-[44px] items-center rounded-xl bg-amber-400 px-5 py-2 font-bold text-gray-900 hover:bg-amber-300">See today’s price on Amazon</a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-gray-700">Today’s hand-checked picks are on the way. In the meantime, the shortcuts below open Amazon’s live deal results for each part of this category.</p>
        )}
      </section>

      <section aria-label="Deal shortcuts" className="mt-8">
        <h2 className="text-2xl font-extrabold text-slate-900">Shop today’s {c.name.toLowerCase()} deals by type</h2>
        <p className="mt-2 text-gray-700">Each shortcut opens Amazon’s current results, so prices and coupons are always live.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {c.shortcuts.map((s) => (
            <a key={s.label} {...linkProps} href={amazonSearchUrl(s.query)} data-affiliate-placement={`daily-deals-${c.slug}-shortcut`} data-product-name={s.label} className="block rounded-xl border border-gray-200 bg-white p-4 hover:border-amber-400">
              <span className="font-bold text-slate-900">{s.label} →</span>
              <span className="mt-1 block text-sm text-gray-600">{s.note}</span>
            </a>
          ))}
        </div>
      </section>

      <section aria-label="How to save" className="mt-10">
        <h2 className="text-2xl font-extrabold text-slate-900">How to spot a real {c.name.toLowerCase()} deal</h2>
        <div className="mt-4 space-y-4">
          {c.tips.map((t) => (
            <div key={t.title}>
              <h3 className="text-lg font-bold text-slate-900">{t.title}</h3>
              <p className="mt-1 leading-relaxed text-gray-800">{t.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Frequently asked questions" className="mt-10">
        <h2 className="text-2xl font-extrabold text-slate-900">Frequently asked questions</h2>
        <div className="mt-4 space-y-3">
          {c.faqs.map((f) => (
            <details key={f.question} className="rounded-xl border border-gray-200 bg-white p-4">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.question}</summary>
              <p className="mt-2 text-gray-700">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <nav aria-label="More daily deals" className="mt-10 rounded-2xl bg-slate-50 p-5">
        <h2 className="text-xl font-extrabold text-slate-900">More daily deals and guides</h2>
        <ul className="mt-3 space-y-2">
          <li><Link href="/daily-deals" className="font-semibold text-teal-800 underline">All daily deals</Link></li>
          {others.map((o) => (
            <li key={o.slug}><Link href={`/daily-deals/${o.slug}`} className="text-teal-800 underline">{o.h1}</Link></li>
          ))}
          {c.related.map((r) => (
            <li key={r.href}><Link href={r.href} className="text-teal-800 underline">{r.label}</Link></li>
          ))}
        </ul>
      </nav>

      <p className="mt-8 text-xs text-gray-500">Prices and availability are set by Amazon and change often. Check the price on Amazon before you buy. As an Amazon Associate, BestPickZone earns from qualifying purchases.</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </main>
  )
}
