import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { withSeo } from '@/lib/seo-metadata'
import { SITE_AUTHOR_NAME, siteAuthorSchema } from '@/lib/site-author'
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd'
import FaqJsonLd from '@/components/seo/FaqJsonLd'
import { swaps, getSwap, swapPath, amazonUrl, CHEAPER_ALTERNATIVES_PATH, type SwapProduct } from '@/lib/cheaper-alternatives'

export const dynamicParams = false

export function generateStaticParams() {
  return swaps.map(s => ({ slug: s.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getSwap(params.slug)
  if (!s) return {}
  return withSeo({ title: s.title, description: s.description }, swapPath(s.slug))
}

const fmtDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

function BuyButton({ p, primary }: { p: SwapProduct; primary?: boolean }) {
  return <a href={amazonUrl(p.asin)} target="_blank" rel="sponsored nofollow noopener" data-product-name={p.name} data-product-category="cheaper-alternatives" data-affiliate-placement={primary ? 'cheaper-pick' : 'name-brand'}
    className={`mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl px-4 py-3 text-center text-sm font-bold transition-colors ${primary ? 'bg-amber-400 text-slate-950 hover:bg-amber-300' : 'bg-slate-900 text-white hover:bg-slate-700'}`}>
    {primary ? 'Check price of the cheaper pick on Amazon' : 'Check price of the name brand on Amazon'}
  </a>
}

function ProductCard({ p, primary }: { p: SwapProduct; primary?: boolean }) {
  return <div className={`flex flex-col rounded-2xl border p-5 ${primary ? 'border-amber-300 bg-amber-50' : 'border-gray-200 bg-white'}`}>
    <p className={`text-xs font-bold uppercase tracking-wider ${primary ? 'text-amber-800' : 'text-slate-500'}`}>{p.role}</p>
    <h3 className="mt-1 text-lg font-bold text-slate-900">{p.name}</h3>
    <p className="mt-1 text-sm text-slate-600">{p.pack}</p>
    <p className="mt-3 text-sm font-semibold text-emerald-800">Good</p>
    <ul className="mt-1 list-disc pl-5 text-sm text-slate-700">{p.good.map(g => <li key={g}>{g}</li>)}</ul>
    <p className="mt-3 text-sm font-semibold text-rose-800">Watch for</p>
    <ul className="mt-1 list-disc pl-5 text-sm text-slate-700">{p.watch.map(w => <li key={w}>{w}</li>)}</ul>
    <div className="mt-auto"><BuyButton p={p} primary={primary} /></div>
  </div>
}

export default function SwapPage({ params }: { params: { slug: string } }) {
  const s = getSwap(params.slug)
  if (!s) notFound()
  const path = swapPath(s.slug)
  const url = `https://bestpickzone.com${path}`
  const others = swaps.filter(o => o.slug !== s.slug)
  const schema = { '@context': 'https://schema.org', '@type': 'Article', headline: s.h1, description: s.description, datePublished: s.published, dateModified: s.updated, mainEntityOfPage: url, author: siteAuthorSchema, publisher: { '@type': 'Organization', name: 'BestPickZone', url: 'https://bestpickzone.com' } }
  return <main className="mx-auto max-w-5xl px-4 py-10">
    <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'Cheaper Alternatives', path: CHEAPER_ALTERNATIVES_PATH }, { name: s.h1 }]} />
    <FaqJsonLd faqs={s.faqs.map(f => ({ question: f.q, answer: f.a }))} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-600"><Link href="/">Home</Link> / <Link href={CHEAPER_ALTERNATIVES_PATH}>Cheaper Alternatives</Link></nav>
    <article>
      <header className="rounded-[2rem] bg-gradient-to-br from-slate-950 via-emerald-950 to-emerald-800 p-6 text-white md:p-9">
        <p className="text-sm font-bold uppercase tracking-widest text-amber-200">Cheaper Alternatives • {s.category}</p>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">{s.h1}</h1>
        <p className="mt-5 text-sm leading-6 text-emerald-50">Affiliate disclosure: As an Amazon Associate, BestPickZone earns from qualifying purchases. Amazon links may earn us a commission at no extra cost to you.</p>
        <p className="mt-3 text-sm text-emerald-100">By <Link href="/about" className="underline">{SITE_AUTHOR_NAME}</Link> • Updated {fmtDate(s.updated)} • Researched comparison; not a hands-on test</p>
      </header>

      <section aria-label="Quick answer" className="mt-7 rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
        <p className="text-sm font-bold uppercase tracking-wider text-emerald-800">Quick answer</p>
        <p className="mt-2 text-lg text-slate-900">{s.verdict}</p>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
          <div><dt className="font-semibold text-slate-600">You save</dt><dd className="font-bold text-slate-900">{s.savings}</dd></div>
          <div><dt className="font-semibold text-slate-600">Quality gap</dt><dd className="font-bold text-slate-900">{s.qualityGap}</dd></div>
          <div><dt className="font-semibold text-slate-600">Compared {s.unit}</dt><dd className="font-bold text-slate-900">{s.cost.budget} vs {s.cost.brand}</dd></div>
        </dl>
      </section>

      <section aria-labelledby="products" className="mt-8">
        <h2 id="products" className="text-2xl font-extrabold text-slate-900">Name brand vs the cheaper pick</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <ProductCard p={s.brand} />
          <ProductCard p={s.budget} primary />
        </div>
      </section>

      <section aria-labelledby="cost" className="mt-10">
        <h2 id="cost" className="text-2xl font-extrabold text-slate-900">Cost {s.unit}</h2>
        <div role="region" aria-label="Cost comparison table" tabIndex={0} className="mt-4 overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full min-w-[30rem] text-left text-sm">
            <thead className="bg-gray-50"><tr><th className="p-3">Item</th><th className="p-3">Cost {s.unit}</th></tr></thead>
            <tbody>
              <tr className="border-t"><td className="p-3">{s.brand.name}</td><td className="p-3">{s.cost.brand}</td></tr>
              <tr className="border-t bg-amber-50"><td className="p-3 font-semibold">{s.budget.name}</td><td className="p-3 font-semibold">{s.cost.budget}</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-slate-600">{s.cost.note} Prices change daily, so check the price per unit Amazon shows under the price before you buy.</p>
      </section>

      <section aria-labelledby="quality" className="mt-10">
        <h2 id="quality" className="text-2xl font-extrabold text-slate-900">Quality: what you give up</h2>
        <div role="region" aria-label="Quality comparison table" tabIndex={0} className="mt-4 overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="bg-gray-50"><tr><th className="p-3">What matters</th><th className="p-3">Name brand</th><th className="p-3">Cheaper pick</th></tr></thead>
            <tbody>{s.quality.map(([a, b, c]) => <tr key={a} className="border-t"><td className="p-3 font-semibold">{a}</td><td className="p-3">{b}</td><td className="p-3">{c}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-white p-5"><h2 className="text-xl font-bold text-slate-900">Switch if</h2><ul className="mt-2 list-disc pl-5 text-slate-700">{s.switchIf.map(t => <li key={t}>{t}</li>)}</ul></div>
        <div className="rounded-2xl border border-rose-200 bg-white p-5"><h2 className="text-xl font-bold text-slate-900">Stay with the name brand if</h2><ul className="mt-2 list-disc pl-5 text-slate-700">{s.stayIf.map(t => <li key={t}>{t}</li>)}</ul></div>
      </section>

      <section aria-labelledby="tips" className="mt-10">
        <h2 id="tips" className="text-2xl font-extrabold text-slate-900">How to save more</h2>
        <ul className="mt-3 list-disc pl-5 text-slate-700">{s.tips.map(t => <li key={t} className="mt-1">{t}</li>)}</ul>
      </section>

      <section aria-labelledby="faq" className="mt-10">
        <h2 id="faq" className="text-2xl font-extrabold text-slate-900">Questions people ask</h2>
        {s.faqs.map(f => <div key={f.q} className="mt-4"><h3 className="font-bold text-slate-900">{f.q}</h3><p className="mt-1 text-slate-700">{f.a}</p></div>)}
      </section>

      <section aria-label="Buy either one" className="mt-10 grid gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-5 sm:grid-cols-2">
        <BuyButton p={s.brand} />
        <BuyButton p={s.budget} primary />
      </section>

      <section aria-labelledby="sources" className="mt-10 text-sm text-slate-600">
        <h2 id="sources" className="text-lg font-bold text-slate-900">Sources</h2>
        <ul className="mt-2 list-disc pl-5">{s.sources.map(src => <li key={src.url}>{src.url.includes('amazon.com') ? src.label : <a href={src.url} rel="noopener" className="underline">{src.label}</a>}</li>)}</ul>
      </section>

      <nav aria-labelledby="more" className="mt-10 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
        <h2 id="more" className="text-lg font-bold text-slate-900">More cheaper alternatives</h2>
        <ul className="mt-2 grid gap-1 sm:grid-cols-2">{others.map(o => <li key={o.slug}><Link href={swapPath(o.slug)} className="text-emerald-800 underline underline-offset-2">Cheaper alternative to {o.label}</Link></li>)}</ul>
        <p className="mt-3"><Link href={CHEAPER_ALTERNATIVES_PATH} className="font-semibold text-emerald-900 underline">See all cheaper alternatives</Link></p>
      </nav>
    </article>
  </main>
}
