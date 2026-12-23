import Link from 'next/link'
import type { Metadata } from 'next'
import { withSeo } from '@/lib/seo-metadata'
import { SITE_AUTHOR_NAME } from '@/lib/site-author'
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd'
import ItemListJsonLd from '@/components/seo/ItemListJsonLd'
import { swaps, upcomingSwaps, swapPath, CHEAPER_ALTERNATIVES_PATH } from '@/lib/cheaper-alternatives'

export const metadata: Metadata = withSeo({
  title: 'Cheaper Alternatives to Name-Brand Household Staples',
  description: 'Cheaper swaps for the name brands you buy on Amazon every month, from Bounty and Charmin to Tide PODS. Cost per unit, quality gap, and who should not switch.',
}, CHEAPER_ALTERNATIVES_PATH)

export default function CheaperAlternativesHub() {
  return <main className="mx-auto max-w-5xl px-4 py-10">
    <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'Cheaper Alternatives' }]} />
    <ItemListJsonLd name="Cheaper alternatives to name-brand staples" items={swaps.map(s => ({ name: s.h1, path: swapPath(s.slug) }))} />
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-600"><Link href="/">Home</Link> / Cheaper Alternatives</nav>
    <header className="rounded-[2rem] bg-gradient-to-br from-slate-950 via-emerald-950 to-emerald-800 p-6 text-white md:p-9">
      <p className="text-sm font-bold uppercase tracking-widest text-amber-200">Cheaper Alternatives</p>
      <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">Cheaper alternatives to the name brands you buy every month</h1>
      <p className="mt-5 max-w-3xl text-lg text-emerald-50">Paper towels, toilet paper, detergent and batteries add up. Each guide here puts a name brand next to a cheaper swap, works out the real cost per sheet, load or battery, and says plainly where the cheaper one falls short.</p>
      <p className="mt-4 text-sm text-emerald-100">By <Link href="/about" className="underline">{SITE_AUTHOR_NAME}</Link> • Researched comparisons; not hands-on tests • As an Amazon Associate, BestPickZone earns from qualifying purchases.</p>
    </header>

    <section className="mt-8 grid gap-4 sm:grid-cols-3" aria-label="How we judge a swap">
      {[['Cost per unit', 'We compare per sheet, load, ounce or battery, never per pack, because pack sizes are built to confuse.'], ['Quality gap', 'Small, noticeable, or depends on the job. We say which, and where the cheaper item falls short.'], ['Who should not switch', 'Every guide names the people who are better off paying for the brand.']].map(([h, t]) => <div key={h} className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5"><h2 className="font-bold text-slate-900">{h}</h2><p className="mt-2 text-sm text-slate-700">{t}</p></div>)}
    </section>

    <section className="mt-10" aria-labelledby="swaps-heading">
      <h2 id="swaps-heading" className="text-2xl font-extrabold text-slate-900">Swaps you can make today</h2>
      <ul className="mt-5 grid gap-4 md:grid-cols-2">
        {swaps.map(s => <li key={s.slug} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">{s.category}</p>
          <h3 className="mt-1 text-lg font-bold"><Link href={swapPath(s.slug)} className="text-slate-900 underline-offset-2 hover:underline">Cheaper alternative to {s.label}</Link></h3>
          <p className="mt-2 text-sm text-slate-700">{s.verdict}</p>
          <p className="mt-3 text-sm"><span className="font-semibold text-emerald-800">{s.savings}</span> <span className="text-gray-500">• Quality gap: {s.qualityGap.toLowerCase()}</span></p>
        </li>)}
      </ul>
    </section>

    <section className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-6" aria-labelledby="next-heading">
      <h2 id="next-heading" className="text-xl font-bold text-slate-900">Coming next</h2>
      <p className="mt-2 text-sm text-slate-700">We are working through the staples people restock most often on Amazon. Next up:</p>
      <ul className="mt-3 grid gap-1 text-sm text-slate-700 sm:grid-cols-3">{upcomingSwaps.map(u => <li key={u}>• {u}</li>)}</ul>
    </section>

    <section className="mt-10 max-w-3xl text-slate-700">
      <h2 className="text-xl font-bold text-slate-900">A note on prices</h2>
      <p className="mt-2">Amazon prices change daily. The per-unit figures in each guide come from recent Amazon list and deal prices, and each guide shows the math. Before you buy, check the price per unit that Amazon shows under the price on the listing.</p>
    </section>
  </main>
}
