import Link from 'next/link'
import Breadcrumb from '@/components/ui/Breadcrumb'
import { withSeo } from '@/lib/seo-metadata'
import { dealsUpdated, formatDealDate, liveDealCategories } from '@/lib/daily-deals'

export const revalidate = 3600

export const metadata = withSeo(
  {
    title: 'Daily Amazon Deals on the Things You Buy Every Week',
    description:
      'Daily Amazon deals on the things you buy every week, from groceries to diapers and wipes. Checked every morning, with tips to tell a real deal from a fake one.',
  },
  '/daily-deals',
)

export default function Page() {
  const cats = liveDealCategories()
  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Daily deals' }]} />
      <header className="mt-4">
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-800">Updated every morning</p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">Daily Amazon deals on what you buy every week</h1>
        <p className="mt-3 text-sm text-gray-600">Updated <time dateTime={dealsUpdated}>{formatDealDate(dealsUpdated)}</time>. As an Amazon Associate, BestPickZone earns from qualifying purchases.</p>
        <p className="mt-4 text-lg leading-relaxed text-gray-800">
          Most shopping deals are for things you buy once. These pages are for the things you buy again and again: groceries, diapers,
          wipes and the hobby supplies you run through every week. Each category page is checked every morning, expired deals come off,
          and every link opens Amazon so you see today’s price before you buy.
        </p>
      </header>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {cats.map((c) => (
          <Link key={c.slug} href={`/daily-deals/${c.slug}`} className="block rounded-2xl border-2 border-amber-200 bg-white p-5 hover:border-amber-400">
            <h2 className="text-xl font-extrabold text-slate-900">{c.h1}</h2>
            <p className="mt-2 text-gray-700">{c.description}</p>
            <span className="mt-3 inline-block font-semibold text-teal-800">See today’s deals →</span>
          </Link>
        ))}
      </div>
      <section className="mt-10">
        <h2 className="text-2xl font-extrabold text-slate-900">How we pick daily deals</h2>
        <p className="mt-2 leading-relaxed text-gray-800">
          We look for discounts on everyday items that beat their usual price per ounce or per count, not just their list price. A deal comes
          off the page when it ends. We don’t show prices, because Amazon prices change during the day and every button takes you to the live
          price on Amazon. New categories are added a few at a time.
        </p>
      </section>
    </main>
  )
}
