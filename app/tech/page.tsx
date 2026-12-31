import { withSeo } from '@/lib/seo-metadata'
import type { Metadata } from 'next'
import Link from 'next/link'
import { withArticleMetadataDefaults } from '@/lib/article-metadata'
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd'
import ItemListJsonLd from '@/components/seo/ItemListJsonLd'

const title = 'Tech Guides: Our Pick for Kindles, Earbuds, Laptops and More'
const description =
  'All our tech guides on one page, with who each is for and what we picked. Kindles, earbuds, headphones, laptops, keyboards, monitors, frames and speakers.'

export const metadata: Metadata = withSeo(withArticleMetadataDefaults({
  title,
  description,
  openGraph: {
    title,
    description,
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

type Guide = { slug: string; name: string; who: string; pick: string; why: string }

// Picks come from the guides themselves. Change one here only when the guide changes.
const groups: { id: string; heading: string; intro: string; guides: Guide[] }[] = [
  {
    id: 'reading',
    heading: 'Kindles',
    intro: 'If you only open one of these, make it the first.',
    guides: [
      { slug: 'which-kindle-to-buy', name: 'Which Kindle to buy', who: 'Anyone buying a first Kindle or replacing an old one.', pick: 'Kindle Paperwhite', why: 'It has a 7-inch screen, a warm light for bedtime and it’s waterproof.' },
      { slug: 'is-the-kindle-paperwhite-worth-it', name: 'Is the Paperwhite worth it?', who: 'You’re stuck between the Paperwhite and the cheapest Kindle.', pick: 'Paperwhite for most people', why: 'Get the basic one if you read a few books a year.' },
      { slug: 'kindle-on-a-budget', name: 'Kindle on a budget', who: 'You want to spend as little as you can.', pick: 'Basic 6-inch Kindle, on sale', why: 'Then borrow your books from the library for free.' },
      { slug: 'kindle-models-history', name: 'Which Kindle do I have?', who: 'You found one in a drawer and want to know how old it is.', pick: 'Nothing to buy yet', why: 'It lists every main model by year, and when it’s time to replace yours.' },
      { slug: 'kindle-scribe-accessories', name: 'Kindle Scribe accessories', who: 'You have the big Kindle you can write on.', pick: 'A cover made for your exact model', why: 'The pen is already in the box.' },
      { slug: 'valentines-day-gifts-for-kindle-readers', name: 'Gifts for people who read', who: 'You’re shopping for a reader.', pick: 'Kindle Paperwhite', why: 'If they only like paper, there’s a reading light that goes around the neck.' },
      { slug: 'kindle-and-e-readers', name: 'All Kindle and e-reader guides', who: 'You already have one and want books, covers or help.', pick: 'No single pick', why: 'It’s a list of everything we have on Kindles.' },
    ],
  },
  {
    id: 'listening',
    heading: 'Earbuds, headphones and speakers',
    intro: 'Your phone decides the earbuds. For the other two, think about where you’ll use them.',
    guides: [
      { slug: 'best-wireless-earbuds', name: 'Wireless earbuds', who: 'You want small ones that fit in a pocket.', pick: 'AirPods Pro 3 or Sony WF-1000XM6', why: 'AirPods for an iPhone, Sony for Android.' },
      { slug: 'airpods-pro-vs-sony-wf-1000xm5', name: 'Last year’s earbuds', who: 'You found an older pair on sale.', pick: 'AirPods Pro 2 or Sony WF-1000XM5', why: 'Same rule: Apple with Apple, Sony for everything else.' },
      { slug: 'best-noise-cancelling-headphones', name: 'Noise-canceling headphones', who: 'You fly, or your office is loud.', pick: 'Sony WH-1000XM6', why: 'It’s light. For long flights, look at the Bose QuietComfort Ultra too.' },
      { slug: 'best-bluetooth-speakers', name: 'Bluetooth speakers', who: 'You want music in the yard or by the pool.', pick: 'JBL Flip 7', why: 'It’s about as big as a water bottle, and water and dust don’t hurt it.' },
    ],
  },
  {
    id: 'desk',
    heading: 'School and desk',
    intro: 'Buy the laptop first. It decides which monitor plugs in without an adapter.',
    guides: [
      { slug: 'best-laptops-for-college-students', name: 'Laptops for college', who: 'Students, and the parents paying for it.', pick: '13-inch MacBook Air', why: 'Engineering and architecture majors usually need Windows. The guide goes by major.' },
      { slug: 'best-budget-monitors', name: 'Monitors under $300', who: 'You’re tired of working on a small laptop screen.', pick: 'LG 27GP850-B, if you find it new', why: 'If you can’t, get the ASUS TUF VG27AQ3A. Both are 27 inches.' },
      { slug: 'best-mechanical-keyboards', name: 'Quiet keyboards', who: 'You type near other people.', pick: 'Keychron K8 Max with silent switches', why: 'Don’t want to swap parts? Get the Logitech MX Keys S.' },
    ],
  },
  {
    id: 'travel',
    heading: 'Travel and gifts',
    intro: 'Two easy presents, and one of them has airline rules.',
    guides: [
      { slug: 'best-portable-power-banks', name: 'Power banks', who: 'Your phone dies before dinner.', pick: 'Anker Nano with a built-in cable', why: 'There’s no cord to forget. Pack it in your carry-on, never in a checked bag.' },
      { slug: 'best-digital-picture-frames', name: 'Digital photo frames', who: 'You want grandparents to see new pictures of the kids.', pick: 'Aura Carver', why: 'You can load the photos before it gets there, and there’s no monthly fee.' },
    ],
  },
]

const guides = groups.flatMap((group) => group.guides.map((guide) => ({ name: guide.name, path: `/tech/${guide.slug}` })))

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
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Tech Guides and What We Picked</h1>
        <p className="text-lg text-gray-600 max-w-3xl">
          These are all of our tech guides, from Kindles to college laptops. Under each one you&rsquo;ll see who it&rsquo;s
          for and the product we&rsquo;d buy. If the pick sounds right, you may not need to read any further. Open the guide
          when you want to know why or see a cheaper choice.
        </p>
        <nav aria-label="Jump to a section" className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
          {groups.map((group) => (
            <a key={group.id} href={`#${group.id}`} className="font-semibold text-blue-700 underline">{group.heading}</a>
          ))}
        </nav>
      </header>

      {groups.map((group) => (
        <section key={group.id} id={group.id} className="mb-12 scroll-mt-24" aria-labelledby={`${group.id}-heading`}>
          <h2 id={`${group.id}-heading`} className="mb-2 text-2xl font-bold text-gray-900">{group.heading}</h2>
          <p className="mb-5 text-gray-700">{group.intro}</p>
          <ul className="grid gap-4 md:grid-cols-2">
            {group.guides.map((guide) => (
              <li key={guide.slug} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h3 className="mb-2 text-lg font-bold">
                  <Link href={`/tech/${guide.slug}`} className="text-blue-700 underline">{guide.name}</Link>
                </h3>
                <p className="mb-2 text-gray-700">{guide.who}</p>
                <p className="text-gray-700"><strong className="text-gray-900">Our pick:</strong> {guide.pick}. {guide.why}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="text-gray-700">
        Looking for a dock, a chair or an arm to hold your monitor? Those are in the{' '}
        <Link href="/wfh" className="font-semibold text-blue-700 underline">home office guides</Link>. Kobo e-readers are
        covered in our <Link href="/deals/e-readers" className="font-semibold text-blue-700 underline">Kindle or Kobo guide</Link>.
      </p>
    </main>
  )
}
