import { withSeo } from '@/lib/seo-metadata'
import type { Metadata } from 'next'
import Link from 'next/link'
import { withArticleMetadataDefaults } from '@/lib/article-metadata'
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd'
import ItemListJsonLd from '@/components/seo/ItemListJsonLd'
import linkTitleData from '@/lib/article-link-titles.json'

export const metadata: Metadata = withSeo(withArticleMetadataDefaults({
  title: 'Best Tech & Electronics Reviews 2026',
  description:
    'Expert reviews and comparisons of the best laptops, headphones, keyboards, monitors, and more. Every pick backed by editorial research with Amazon and Best Buy links.',
  openGraph: {
    title: 'Best Tech & Electronics Reviews 2026',
    description:
      'Expert reviews and comparisons of the best laptops, headphones, keyboards, monitors, and more.',
    url: 'https://bestpickzone.com/tech',
    siteName: 'BestPickZone',
    type: 'website',
  },
  alternates: {
    canonical: 'https://bestpickzone.com/tech',
  },
}, {
  publishedTime: '2026-01-01T00:00:00Z',
  category: 'tech', metadataType: 'website' }), "/tech")

const linkTitles = linkTitleData as Record<string, string>

const problems = [
  { problem: 'Which Kindle should I buy?', answer: 'The Paperwhite, for most people. It has a 7-inch screen, a light you can make warmer at night, and it can handle a drop in the bath. Get the basic Kindle if you want the smallest one or the lowest price.', slug: 'which-kindle-to-buy', guide: 'Kindles compared' },
  { problem: 'How old is my Kindle?', answer: 'If it has a keyboard, it’s from 2010 or earlier. If it has no light, it’s probably from before 2019. Knowing the model tells you what it can still do.', slug: 'kindle-models-history', guide: 'Find out which Kindle you have' },
  { problem: 'Which earbuds work with my phone and my laptop?', answer: 'The Sony WF-1000XM6. It stays connected to both, so you don’t have to keep switching. If everything you own is Apple, get the AirPods Pro 3.', slug: 'best-wireless-earbuds', guide: 'Wireless earbuds' },
  { problem: 'What headphones are best for a long flight?', answer: 'The Bose QuietComfort Ultra (2nd Gen) if comfort matters most. The Sony WH-1000XM6 is lighter. Both block a lot of engine noise.', slug: 'best-noise-cancelling-headphones', guide: 'Noise-canceling headphones' },
  { problem: 'Can I bring a power bank on a plane?', answer: 'Yes, in your carry-on. Never in a checked bag. Most of the ones made for phones are small enough. The big ones for laptops can go over the limit, so check first.', slug: 'best-portable-power-banks', guide: 'Power banks and flight rules' },
  { problem: 'What’s a good photo frame for a grandparent?', answer: 'The Aura Carver. You can load the photos before it ships, so they only have to connect it to Wi-Fi. There’s no monthly fee.', slug: 'best-digital-picture-frames', guide: 'Digital photo frames' },
  { problem: 'Which laptop should I get for college?', answer: 'Check the major first. Engineering and architecture students usually need Windows. A Mac is fine for most others.', slug: 'best-laptops-for-college-students', guide: 'Laptops for college' },
  { problem: 'How do I get a quieter keyboard?', answer: 'Get one with silent switches, the parts under each key. They cut the click your coworkers hear.', slug: 'best-mechanical-keyboards', guide: 'Quiet keyboards' },
  { problem: 'What monitor should I get for under $300?', answer: 'A 27-inch screen labeled 1440p. That means text looks sharper than on a cheap one the same size. Make sure your desk is deep enough to sit back from it.', slug: 'best-budget-monitors', guide: 'Monitors under $300' },
  { problem: 'What speaker can I take to the pool?', answer: 'The JBL Flip 7. It’s about the size of a water bottle, and water and dust won’t hurt it.', slug: 'best-bluetooth-speakers', guide: 'Bluetooth speakers' },
]

const more = [
  { slug: 'kindle-and-e-readers', title: 'New to Kindle? Start here' },
  { slug: 'is-the-kindle-paperwhite-worth-it', title: 'Is the Paperwhite worth it over the basic Kindle?' },
  { slug: 'kindle-on-a-budget', title: 'The cheapest way to read on a Kindle' },
  { slug: 'kindle-scribe-accessories', title: 'Kindle Scribe covers, pens and screen films' },
  { slug: 'valentines-day-gifts-for-kindle-readers', title: 'Gifts for someone who reads on a Kindle' },
  { slug: 'airpods-pro-vs-sony-wf-1000xm5', title: 'AirPods Pro 2 or Sony WF-1000XM5, if you find them on sale' },
]

const guides = [
  ...problems.map((row) => ({ name: linkTitles[`/tech/${row.slug}`] ?? row.guide, path: `/tech/${row.slug}` })),
  ...more.map((row) => ({ name: row.title, path: `/tech/${row.slug}` })),
]

export default function TechPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'Tech' }]} />
      <ItemListJsonLd name="Tech guides" items={guides} />
      <nav className="text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-800 font-medium">Tech</span>
      </nav>

      <header className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Which Kindle, Earbuds or Laptop Should You Buy?
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl">
          For most people, the Kindle to buy is the Paperwhite. Earbuds depend on your phone, and a college laptop depends on
          your major. You&rsquo;ll find our short answers to those and seven other questions here. Open the full guide if
          you want more choices.
        </p>
      </header>

      <section className="mb-12" aria-labelledby="problem-heading">
        <h2 id="problem-heading" className="mb-4 text-2xl font-bold text-gray-900">Quick answers</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {problems.map((row) => (
            <li key={row.slug} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h3 className="mb-2 text-lg font-bold text-gray-900">{row.problem}</h3>
              <p className="mb-3 text-gray-700">{row.answer}</p>
              <Link href={`/tech/${row.slug}`} className="font-semibold text-blue-700 underline">{row.guide}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-12" aria-labelledby="check-heading">
        <h2 id="check-heading" className="mb-4 text-2xl font-bold text-gray-900">Check this before you order</h2>
        <ul className="list-disc space-y-3 pl-6 text-gray-700">
          <li>
            <strong>Kindle covers:</strong> match the year, not just the name. A cover for an older Scribe may not fit a newer one.
          </li>
          <li>
            <strong>Power banks:</strong> look for a number followed by &ldquo;Wh&rdquo; on the label. Under 100 is fine to
            fly with. If it&rsquo;s higher, ask your airline.
          </li>
          <li>
            <strong>Laptops for school:</strong> ask the department which programs students have to run. Some don&rsquo;t work on a Mac.
          </li>
          <li>
            <strong>Monitors:</strong> look at the ports on your laptop. If it only has USB-C and the monitor only has HDMI, you
            need an adapter.
          </li>
        </ul>
      </section>

      <section aria-labelledby="more-heading">
        <h2 id="more-heading" className="mb-4 text-2xl font-bold text-gray-900">More Kindle and earbud guides</h2>
        <ul className="grid gap-x-6 md:grid-cols-2">
          {more.map((row) => (
            <li key={row.slug} className="border-b border-gray-100">
              <Link href={`/tech/${row.slug}`} className="block py-3 font-medium text-gray-800 hover:text-blue-700 hover:underline">{row.title}</Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-gray-700">
          Setting up a desk? Docks, monitor arms and chairs are in the{' '}
          <Link href="/wfh" className="font-semibold text-blue-700 underline">home office guides</Link>.
        </p>
      </section>
    </main>
  )
}
