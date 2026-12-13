import { withSeo } from '@/lib/seo-metadata'
import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/ui/Breadcrumb'
import { withArticleMetadataDefaults } from '@/lib/article-metadata'
import { SITE_AUTHOR_NAME, siteAuthorSchema } from '@/lib/site-author'

const pageUrl = 'https://bestpickzone.com/about'
const description = 'Who writes BestPickZone, what the site covers, how the guides are researched, and how the site earns money from affiliate links.'

export const metadata: Metadata = withSeo(withArticleMetadataDefaults(
  {
    title: 'About BestPickZone',
    description,
    alternates: { canonical: pageUrl },
    openGraph: { title: 'About BestPickZone', description, url: pageUrl, type: 'website' },
  },
  { category: 'home-kitchen', metadataType: 'website' }
), '/about')

const card = 'mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm'
const body = 'mt-4 space-y-4 text-base leading-8 text-slate-700'

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'AboutPage', name: 'About BestPickZone', url: pageUrl, description,
        mainEntity: siteAuthorSchema,
        publisher: { '@type': 'Organization', name: 'BestPickZone', url: 'https://bestpickzone.com' },
      }) }} />

      <section className="rounded-[2rem] border border-slate-200 bg-[linear-gradient(140deg,#f8fafc_0%,#ffffff_45%,#fef3c7_100%)] px-6 py-8 shadow-sm">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-slate-600">About</p>
        <h1 className="text-4xl font-black text-slate-900 md:text-5xl">About BestPickZone</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
          BestPickZone is a small, independent site of buying guides and reading lists. Each guide tries to answer one question well: which product fits your space, your routine and your budget, and what you should check before you buy.
        </p>
      </section>

      <section className={card}>
        <h2 className="text-2xl font-black text-slate-900">Who writes the guides</h2>
        <div className={body}>
          <p>
            The guides are written and updated by {SITE_AUTHOR_NAME}. {SITE_AUTHOR_NAME} is a pen name used by the site’s editor, who prefers to keep their personal life separate from the site. The name stays the same on every guide, so you always know the same person is responsible for the recommendations.
          </p>
          <p>
            {SITE_AUTHOR_NAME} is not a certified expert in coffee, ergonomics or any other field covered here, and the site does not run a testing lab. The guides are careful research, written for people who want a clear answer without reading dozens of reviews themselves.
          </p>
        </div>
      </section>

      <section className={card}>
        <h2 className="text-2xl font-black text-slate-900">What we cover</h2>
        <div className={body}>
          <p>
            Home espresso and coffee gear, home office and desk setups, home and kitchen products, tech such as e-readers and headphones, beauty tools, and book recommendations by genre and reader.
          </p>
          <p>Good places to start:</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold text-slate-700">
          <Link href="/coffee/home-espresso-setup" className="rounded-full bg-slate-50 px-4 py-3 ring-1 ring-slate-200 hover:text-amber-700">Home espresso setup</Link>
          <Link href="/wfh/desk-setup-guide" className="rounded-full bg-slate-50 px-4 py-3 ring-1 ring-slate-200 hover:text-sky-700">Desk setup guide</Link>
          <Link href="/tech/kindle-and-e-readers" className="rounded-full bg-slate-50 px-4 py-3 ring-1 ring-slate-200 hover:text-violet-700">Kindle and e-readers</Link>
          <Link href="/books" className="rounded-full bg-slate-50 px-4 py-3 ring-1 ring-slate-200 hover:text-violet-700">Book recommendations</Link>
        </div>
      </section>

      <section className={card}>
        <h2 className="text-2xl font-black text-slate-900">How the guides are made</h2>
        <div className={body}>
          <p>
            Recommendations come from manufacturer specifications and manuals, patterns in owner reviews, price history and return terms. Most guides are researched rather than hands-on tests, and each comparison says so. The full method is on the <Link href="/how-we-pick" className="font-semibold underline">How we pick</Link> page.
          </p>
        </div>
      </section>

      <section className="mt-8 rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-2xl font-black text-slate-900">How the site makes money</h2>
        <p className="mt-4 text-base leading-8 text-slate-700">
          As an Amazon Associate I earn from qualifying purchases. BestPickZone participates in affiliate programs, including the Amazon Services LLC Associates Program, and may earn a commission when you buy through links on the site, at no extra cost to you. Commissions do not decide which product we recommend. Read the full <Link href="/disclosure" className="font-semibold underline">affiliate disclosure</Link>.
        </p>
      </section>
    </main>
  )
}
