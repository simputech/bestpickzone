import { withSeo } from '@/lib/seo-metadata'
import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/ui/Breadcrumb'
import { withArticleMetadataDefaults } from '@/lib/article-metadata'
import { SITE_AUTHOR_NAME } from '@/lib/site-author'

const pageUrl = 'https://bestpickzone.com/how-we-pick'
const description = 'How BestPickZone researches and chooses products: the sources we use, what we check before recommending something, what we do not do, and how guides are updated.'

export const metadata: Metadata = withSeo(withArticleMetadataDefaults(
  {
    title: 'How We Pick Products',
    description,
    alternates: { canonical: pageUrl },
    openGraph: { title: 'How We Pick Products', description, url: pageUrl, type: 'website' },
  },
  { category: 'home-kitchen', metadataType: 'website' }
), '/how-we-pick')

const steps: Array<{ title: string; text: string }> = [
  { title: 'Start with the buyer’s situation', text: 'Each guide begins with a specific situation, such as a small kitchen, a shallow desk or a Bambino owner who needs a grinder. Products are judged on how well they fit that situation, not on a general score.' },
  { title: 'Read the manufacturer’s specifications and manuals', text: 'Dimensions, basket and port sizes, weight limits, compatibility and warranty terms come from the maker’s own pages and manuals wherever possible.' },
  { title: 'Look for patterns in owner reviews', text: 'We read owner reviews across retailers and forums for problems that come up again and again, like a part that wears out or a fit issue, rather than relying on star ratings.' },
  { title: 'Check price history and return terms', text: 'A product that is usually cheaper elsewhere, or that is hard to return, is less likely to be recommended. Prices change, so the guides link to the current price instead of quoting one.' },
  { title: 'Name the tradeoff', text: 'Every pick includes who should skip it. If a cheaper option does the job for most people, the guide says so.' },
]

export default function HowWePickPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'How we pick' }]} />

      <section className="rounded-[2rem] border border-slate-200 bg-[linear-gradient(140deg,#f8fafc_0%,#ffffff_45%,#fef3c7_100%)] px-6 py-8 shadow-sm">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-slate-600">Editorial method</p>
        <h1 className="text-4xl font-black text-slate-900 md:text-5xl">How we pick products</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
          BestPickZone guides are researched recommendations. This page explains where the information comes from, what we check, and what we do not claim.
        </p>
      </section>

      <section className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-black text-slate-900">Our process</h2>
        <ol className="mt-4 space-y-5">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-100 font-black text-amber-800">{i + 1}</span>
              <div><h3 className="font-bold text-slate-900">{step.title}</h3><p className="mt-1 leading-7 text-slate-700">{step.text}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-black text-slate-900">What we do not do</h2>
        <ul className="mt-4 list-disc space-y-3 pl-6 text-base leading-8 text-slate-700">
          <li>We do not run a testing lab, and most guides are not hands-on tests. Comparison pages are labelled as researched comparisons.</li>
          <li>We do not choose products by commission rate.</li>
          <li>We do not invent personal experience. If a guide has not been tested in person, it does not say it was.</li>
        </ul>
      </section>

      <section className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-black text-slate-900">Updates and corrections</h2>
        <p className="mt-4 text-base leading-8 text-slate-700">
          Guides show the date they were last updated. They are revised when a model is replaced, a product is discontinued or new information changes a recommendation. {SITE_AUTHOR_NAME}, the pen name of the site’s editor, is responsible for every guide. Read more <Link href="/about" className="font-semibold underline">about BestPickZone</Link>.
        </p>
      </section>

      <section className="mt-8 rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-2xl font-black text-slate-900">Affiliate links</h2>
        <p className="mt-4 text-base leading-8 text-slate-700">
          As an Amazon Associate I earn from qualifying purchases. Some links on BestPickZone are affiliate links, and we may earn a commission at no extra cost to you. See the <Link href="/disclosure" className="font-semibold underline">affiliate disclosure</Link> for details.
        </p>
      </section>
    </main>
  )
}
