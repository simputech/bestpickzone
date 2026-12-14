import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you were looking for could not be found.',
  robots: { index: false, follow: false },
}

const groups: Array<{ title: string; links: Array<{ href: string; label: string }> }> = [
  { title: 'Gift guides', links: [
    { href: '/home-kitchen/last-minute-christmas-gifts-that-arrive-in-time', label: 'Last-minute gifts that still arrive' },
    { href: '/coffee/best-gifts-for-coffee-lovers', label: 'Gifts for coffee lovers' },
    { href: '/books/reader-picks/best-gifts-for-book-lovers', label: 'Gifts for book lovers' },
    { href: '/home-kitchen/stocking-stuffers-under-10', label: 'Stocking stuffers under $10' },
  ] },
  { title: 'Start here', links: [
    { href: '/coffee/home-espresso-setup', label: 'Home espresso setup' },
    { href: '/wfh/desk-setup-guide', label: 'Desk setup guide' },
    { href: '/tech/kindle-and-e-readers', label: 'Kindle and e-readers' },
    { href: '/books', label: 'All book lists' },
  ] },
  { title: 'Top picks', links: [
    { href: '/tech/which-kindle-to-buy', label: 'Which Kindle to buy' },
    { href: '/books/best-books-of-all-time', label: 'Best books of all time' },
    { href: '/coffee/best-milk-frothers', label: 'Best milk frothers' },
    { href: '/most-read-on-bestpickzone-2026', label: 'Most read on BestPickZone in 2026' },
  ] },
]

export default function NotFound() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-20">
      <p className="text-6xl font-extrabold text-teal-200 mb-4 text-center">404</p>
      <h1 className="text-3xl font-bold text-gray-900 mb-3 text-center">We couldn&apos;t find that page</h1>
      <p className="text-gray-600 mb-10 leading-relaxed text-center">It may have moved. These are the guides people use most.</p>
      <div className="grid gap-6 sm:grid-cols-3">
        {groups.map((g) => (
          <section key={g.title}>
            <h2 className="text-sm font-bold uppercase tracking-wider text-amber-700 mb-3">{g.title}</h2>
            <ul className="space-y-2">
              {g.links.map((l) => (
                <li key={l.href}><Link href={l.href} className="block rounded-lg border border-gray-200 p-3 text-sm font-medium text-gray-800 hover:border-teal-400 hover:text-teal-700">{l.label} →</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-10 text-center"><Link href="/" className="font-bold text-teal-700 underline">Back to the homepage</Link></p>
    </main>
  )
}
