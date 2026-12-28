import { PRINTABLE_PRICE, allPrintableOffers } from '@/lib/printable-offers'
import type { Metadata } from 'next'
import Link from 'next/link'
import { withSeo } from '@/lib/seo-metadata'
import { withArticleMetadataDefaults } from '@/lib/article-metadata'
import { authorRankingGuides } from '@/lib/author-ranking-guides'

export const metadata: Metadata = withSeo(withArticleMetadataDefaults({
  title: 'Book Recommendations & Practical Buying Guides',
  description: 'Find your next book or compare coffee gear, home office equipment, and kitchen essentials. Start with your reading mood, available space, and everyday routine.',
  alternates: { canonical: 'https://bestpickzone.com/' },
  openGraph: { type: 'website', url: 'https://bestpickzone.com/' },
}, { category: 'shopping', metadataType: 'website' }), '/')

const shoppingPaths = [
  { href: '/cheaper-alternatives', title: 'Cheaper Alternatives', need: 'Pay less for the staples you restock', description: 'Swap name-brand paper towels, detergent and batteries for cheaper picks, with the cost per unit and the quality gap spelled out.' },
  { href: '/coffee', title: 'Coffee', need: 'Make room for your daily brew', description: 'Choose a brewing method, then check counter height, grinder needs, and whether accessories fit your machine.' },
  { href: '/wfh', title: 'Work from home', need: 'Fix the part of your desk that gets in the way', description: 'Start with screen placement, laptop connections, chair fit, or call lighting before adding more equipment.' },
  { href: '/home-kitchen', title: 'Home & Kitchen', need: 'Buy for the meals and spaces you use', description: 'Compare appliances, compatible attachments, dorm essentials, and outdoor gear by use, cleanup, and storage.' },
]
const bookPaths = [
  { href: '/books/authors', title: 'By author', note: 'Find a starting point and what to read next.' },
  { href: '/books/genre-fiction', title: 'By genre', note: 'Explore thrillers, fantasy, romance, and more.' },
  { href: '/books/self-help', title: 'By goal', note: 'Browse habits, work, ideas, and personal growth.' },
  { href: '/books/kids-and-ya', title: 'Kids & YA', note: 'Find reading options for younger readers.' },
  { href: '/books/reader-picks', title: 'By occasion', note: 'Choose for a book club, trip, or quiet afternoon.' },
]
const usefulGuides = [
  { href: '/coffee/best-coffee-makers-for-low-cabinets', title: 'Coffee makers for low cabinets', description: 'Check filling access and operating space as well as the closed height.' },
  { href: '/wfh/best-usb-c-docks-for-two-monitors', title: 'Docks for two external monitors', description: 'Match the display setup to your exact laptop, operating system, and charging needs.' },
  { href: '/home-kitchen/ninja-creami-containers-compatibility', title: 'Ninja CREAMi container compatibility', description: 'Use the machine model to identify the container family before ordering extras.' },
  { href: '/wfh/best-monitor-arms-for-shallow-desks', title: 'Monitor arms for shallow desks', description: 'Plan the folded arm, wall clearance, and space left between you and the screen.' },
]

const popularComparisons = [
  { href: '/books/best-leadership-books', title: 'Best leadership books of 2026' },
  { href: '/books/stephen-king-vs-dean-koontz', title: 'Stephen King vs. Dean Koontz' },
  { href: '/books/agatha-christie-vs-arthur-conan-doyle', title: 'Agatha Christie vs. Arthur Conan Doyle' },
  { href: '/books/hemingway-vs-fitzgerald', title: 'Hemingway vs. Fitzgerald' },
  { href: '/books/authors/best-alex-michaelides-books', title: 'Alex Michaelides books' },
  { href: '/books/authors/best-lee-child-books', title: 'Lee Child books: where to start' },
  { href: '/wfh/elgato-stream-deck-mk2-vs-logitech-mx-creative-console', title: 'MX Keypad vs. Stream Deck MK.2' },
  { href: '/wfh/fully-jarvis-vs-uplift-v2-standing-desk', title: 'Fully Jarvis vs. Uplift V2' },
  { href: '/coffee/timemore-chestnut-c3-vs-kingrinder-k6', title: 'KINGrinder K6 vs. Timemore C3' },
  { href: '/tech/best-budget-monitors', title: 'Budget monitors with a $300 ceiling' },
  { href: '/tech/best-wireless-earbuds', title: 'Best wireless earbuds for 2026' },
  { href: '/home-kitchen/best-coffee-makers-under-100', title: 'Coffee makers around $100' },
]


// Seasonal shelf near the top of the home page. The page rebuilds hourly, so the
// shipped gift guides show through Dec 20, instant digital gifts Dec 21-25, and New Year picks until Jan 31.
export const revalidate = 3600

const giftGuides = [
  { href: '/home-kitchen/last-minute-christmas-gifts-that-arrive-in-time', title: 'Last-minute gifts that still arrive in time' },
  { href: '/coffee/best-gifts-for-coffee-lovers', title: 'Gifts for coffee lovers' },
  { href: '/home-kitchen/stocking-stuffers-under-10', title: 'Stocking stuffers under $10' },
  { href: '/home-kitchen/secret-santa-gifts', title: 'Secret Santa gifts' },
  { href: '/home-kitchen/white-elephant-gift-ideas', title: 'White elephant gift ideas' },
]

const instantGiftGuides = [
  { href: '/home-kitchen/digital-gifts-that-arrive-instantly', title: 'Digital gifts that arrive instantly' },
  { href: '/amazon-offers/audible-12-month-gift-membership', title: 'Audible gift memberships' },
  { href: '/amazon-offers/kindle-unlimited-24-month-gift', title: 'Kindle Unlimited gifts' },
  { href: '/books/gifts-for-readers-by-budget', title: 'Gifts for readers by budget' },
  { href: '/home-kitchen/last-minute-christmas-gifts-that-arrive-in-time', title: 'Last-minute gifts that still arrive' },
]

const newYearGuides = [
  { href: '/books/2027-reading-challenge', title: 'Take the 2027 reading challenge' },
  { href: '/coffee/complete-small-kitchen-home-coffee-bar-setup', title: 'Set up a home coffee bar' },
  { href: '/coffee/what-to-buy-with-your-breville-bambino-plus', title: 'What to buy with a Breville Bambino Plus' },
  { href: '/wfh/best-products-for-your-home-office', title: 'Home office upgrades worth making' },
  { href: '/tech/which-kindle-to-buy', title: 'Read more this year: which Kindle to buy' },
]

function seasonalShelf(now = new Date()) {
  // Compare calendar dates in US Eastern time.
  const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now)
  if (day >= '2026-12-01' && day <= '2026-12-20') return { heading: 'Holiday gift guides', note: 'Order soon to have gifts arrive before Christmas.', items: giftGuides }
  if (day >= '2026-12-21' && day <= '2026-12-25') return { heading: 'Too late to ship? Gifts that arrive instantly', note: 'Send these by email, even on Christmas morning.', items: instantGiftGuides }
  if (day >= '2026-12-26' && day <= '2027-01-31') return { heading: 'Start the new year with better gear', note: 'Our most useful guides for a home coffee routine, a better desk and more reading.', items: newYearGuides }
  return null
}

export default function HomePage() {
  const shelf = seasonalShelf()
  return (
    <main id="main-content" className="hub-shell">
      <header className="hub-hero">
        <p className="hub-kicker">Books · Coffee · Work · Home</p>
        <h1>Find your next read.<br />Choose what fits your life.</h1>
        <p className="hub-lead">Start with the kind of book you want to read or the everyday problem you want to solve. Explore reading guides by author and mood, or compare gear around your space, routine, and the equipment you already own.</p>
        <div className="hub-home-actions">
          <Link href="/books" className="hub-button">Find a book <span aria-hidden="true">→</span></Link>
          <a href="#printables" className="hub-button secondary">Printables, ${PRINTABLE_PRICE} each <span aria-hidden="true">↓</span></a>
          <a href="#shopping" className="hub-button secondary">Explore buying guides <span aria-hidden="true">↓</span></a>
        </div>
      </header>
      {shelf && <section className="hub-section" aria-labelledby="seasonal-heading">
        <h2 id="seasonal-heading">{shelf.heading}</h2>
        <p className="hub-note">{shelf.note}</p>
        <ul className="hub-directory">{shelf.items.map(item => <li key={item.href}><Link href={item.href}>{item.title} <span aria-hidden="true">→</span></Link></li>)}</ul>
      </section>}
      <section id="printables" className="hub-section" aria-labelledby="printables-heading">
        <h2 id="printables-heading">Printable planners and binders, ${PRINTABLE_PRICE} each</h2>
        <p className="hub-note">Made by BestPickZone. Pay once, download the PDF right away and print it at home.</p>
        <div className="hub-choice-grid hub-printables">{allPrintableOffers.map(item => <article key={item.slug} className="hub-choice">
          <h3>{item.title}</h3><p>{item.summary} {item.pages} pages.</p>
          <Link href={item.path} aria-label={`See the ${item.title}, $${PRINTABLE_PRICE}`}>See what is inside: ${PRINTABLE_PRICE} <span aria-hidden="true">→</span></Link>
        </article>)}</div>
      </section>
      <section className="hub-section" aria-labelledby="books-heading">
        <h2 id="books-heading">Choose your next book by what matters to you</h2>
        <p className="hub-note">Want to try an unfamiliar author? Start with their reading guide. For a particular mood or occasion, browse by genre or reader picks.</p>
        <nav aria-label="Find books by interest" className="hub-book-paths">{bookPaths.map(item => <Link key={item.href} href={item.href}>{item.title}<span>{item.note}</span></Link>)}</nav>
      </section>
      <section id="shopping" className="hub-section" aria-labelledby="shopping-heading">
        <h2 id="shopping-heading">What are you choosing for?</h2>
        <div className="hub-choice-grid hub-home-grid">{shoppingPaths.map(item => <article key={item.href} className="hub-choice">
          <p className="hub-kicker">{item.title}</p><h3>{item.need}</h3><p>{item.description}</p>
          <Link href={item.href}>Explore {item.title} guides <span aria-hidden="true">→</span></Link>
        </article>)}</div>
      </section>
      <section className="hub-section" aria-labelledby="fit-heading">
        <h2 id="fit-heading">Check the fit before you buy</h2>
        <div className="hub-related">{usefulGuides.map(item => <article key={item.href}>
          <h3><Link href={item.href}>{item.title}</Link></h3><p>{item.description}</p>
        </article>)}</div>
      </section>
      <section className="hub-section" aria-labelledby="popular-heading">
        <h2 id="popular-heading">Popular comparisons readers start with</h2>
        <ul className="hub-directory">{popularComparisons.map(item => <li key={item.href}><Link href={item.href}>{item.title} <span aria-hidden="true">→</span></Link></li>)}</ul>
      </section>
      <section className="hub-section" aria-labelledby="authors-heading">
        <h2 id="authors-heading">Find your first book by a thriller author</h2>
        <p className="hub-note">Compare starting points, reading order, and reasons to choose a different book in these author guides.</p>
        <ul className="hub-directory">{authorRankingGuides.map(guide => <li key={guide.path}><Link href={guide.path}>{guide.author}: where to start <span aria-hidden="true">→</span></Link></li>)}</ul>
        <Link href="/books/authors" className="hub-button secondary">Browse all author guides <span aria-hidden="true">→</span></Link>
      </section>
      <section className="hub-section hub-checklist" aria-labelledby="decision-heading">
        <h2 id="decision-heading">Make a shortlist you can use</h2>
        <ul>
          <li>For books, decide whether you want a standalone story or a series, then compare tone and pacing in the reading guide.</li>
          <li>For gear, write down your measurements and exact model numbers before comparing features or accessories.</li>
          <li>Before ordering, check the selected edition or product variant, included parts, current price, and seller return terms.</li>
        </ul>
      </section>
      <section className="hub-section" aria-labelledby="more-heading">
        <h2 id="more-heading">More ways to explore</h2>
        <nav className="hub-topics" aria-label="More buying guides">
          <Link href="/beauty">Beauty tools and routines</Link><Link href="/tech">Tech buying guides</Link>
          <Link href="/mahjong">Mahjong sets and accessories</Link><Link href="/health-fitness">Health & Fitness</Link>
          <Link href="/finance-software">Finance & Software</Link><Link href="/deals">Shopping categories</Link>
        </nav>
        <div className="hub-related"><article><h3><Link href="/deal-agent">Talk through a shopping question</Link></h3><p>Tell the Deal Agent what you need, what you already own, and your budget to help narrow the options.</p></article><article><h3><Link href="/disclosure">Understand our affiliate links</Link></h3><p>We may earn a commission when you buy through links on this site, at no extra cost to you. Read how those links work.</p></article></div>
      </section>
    </main>
  )
}
