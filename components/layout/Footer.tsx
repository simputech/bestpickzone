'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { getSectionArticleLinks, getSectionFromPathname, siteSections } from '@/lib/site-sections'

const authorLinks = [
  { href: '/books/best-stephen-king-books', label: 'Stephen King' },
  { href: '/books/best-colleen-hoover-books', label: 'Colleen Hoover' },
  { href: '/books/best-malcolm-gladwell-books', label: 'Malcolm Gladwell' },
  { href: '/books/best-neil-gaiman-books', label: 'Neil Gaiman' },
  { href: '/books/best-haruki-murakami-books', label: 'Haruki Murakami' },
]

const genreLinks = [
  { href: '/books/best-psychological-thrillers', label: 'Psychological Thrillers' },
  { href: '/books/best-fantasy-series-for-adults', label: 'Fantasy Series' },
  { href: '/books/best-horror-novels', label: 'Horror Novels' },
  { href: '/books/best-romantasy-books', label: 'Romantasy' },
  { href: '/books/genre-fiction/best-historical-fiction-books', label: 'Historical Fiction' },
]

const popularLinks = [
  { href: '/books/best-beach-reads', label: 'Best Beach Reads' },
  { href: '/books/best-book-club-books', label: 'Best Book Club Books' },
  { href: '/books/best-audiobooks-on-audible', label: 'Best Audiobooks' },
  { href: '/books/best-feel-good-books', label: 'Best Feel-Good Books' },
  { href: '/books/best-books-of-all-time', label: 'Best Books of All Time' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  const pathname = usePathname() || '/'
  const reading = pathname === '/books' || pathname.startsWith('/books/')
  const sectionKey = getSectionFromPathname(pathname)
  const section = siteSections.find(item => item.key === sectionKey)
  const contextualLinks = sectionKey ? getSectionArticleLinks(sectionKey).filter(item => item.href !== pathname).slice(0, 5).map(item => ({ href: item.href, label: item.title })) : []
  const firstLinks = reading ? authorLinks : contextualLinks.length ? contextualLinks : siteSections.slice(0, 5).map(item => ({ href: item.href, label: item.title }))
  const secondLinks = reading ? genreLinks : siteSections.filter(item => item.key !== sectionKey).slice(0, 5).map(item => ({ href: item.href, label: item.title }))
  const thirdLinks = reading ? popularLinks : [
    { href: '/deals', label: 'Find a product' },
    { href: '/deal-agent', label: 'Ask the Deal Agent' },
    { href: '/deal-alerts', label: 'Watchlist and alerts' },
    { href: '/about', label: 'About BestPickZone' },
    { href: '/how-we-pick', label: 'How we pick products' },
    { href: '/disclosure', label: 'How affiliate links work' },
    { href: '/privacy', label: 'Privacy and cookies' },
  ]

  return (
    <footer className="bg-gray-900 text-gray-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="mb-10 rounded-3xl border border-gray-700 bg-gray-950/60 p-6">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-yellow-400">
            Explore Every Section
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {siteSections.map((section) => (
              <Link
                key={section.href}
                href={section.href}
                className="rounded-2xl border border-gray-700 bg-gray-900 px-4 py-4 transition hover:border-yellow-400 hover:text-white"
              >
                <p className="font-semibold text-white">{section.title}</p>
                <p className="mt-1 text-xs leading-5 text-gray-400">{section.description}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-2xl font-black tracking-tight mb-4 block"
              style={{ fontFamily: 'Poppins, system-ui, sans-serif' }}
            >
              Best<span className="text-yellow-400">Pick</span>Zone
            </Link>
            <p className="text-sm leading-relaxed mb-4">
              Practical buying guides and reading recommendations. Compare fit,
              limitations and tradeoffs before you choose.
            </p>
            <Link
              href={reading ? '/books' : section?.href || '/'}
              className="inline-block text-sm font-semibold bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg hover:bg-yellow-300 transition-colors"
            >
              {reading ? 'Browse All Books' : section ? `Explore ${section.title}` : 'Explore BestPickZone'} →
            </Link>
          </div>

          {/* By Author */}
          <div>
            <p className="text-white text-sm font-bold mb-4 uppercase tracking-wider">{reading ? 'By Author' : section ? `More in ${section.title}` : 'Buying guides'}</p>
            <ul className="space-y-2 text-sm">
              {firstLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-yellow-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={reading ? '/books/authors' : section?.href || '/'} className="text-yellow-500 hover:text-yellow-400 transition-colors font-medium">
                  {reading ? 'See all authors' : 'Explore the full collection'} →
                </Link>
              </li>
            </ul>
          </div>

          {/* By Genre */}
          <div>
            <p className="text-white text-sm font-bold mb-4 uppercase tracking-wider">{reading ? 'By Genre' : 'Other interests'}</p>
            <ul className="space-y-2 text-sm">
              {secondLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-yellow-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/books/genre-fiction" className="text-yellow-500 hover:text-yellow-400 transition-colors font-medium">
                  {reading ? 'See all genres' : 'Explore books'} →
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Lists */}
          <div>
            <p className="text-white text-sm font-bold mb-4 uppercase tracking-wider">{reading ? 'Popular Lists' : 'Shopping tools and policies'}</p>
            <ul className="space-y-2 text-sm">
              {thirdLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-yellow-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={reading ? '/books/reader-picks' : '/deals'} className="text-yellow-500 hover:text-yellow-400 transition-colors font-medium">
                  {reading ? 'See all lists' : 'Explore product categories'} →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Affiliate Disclosure */}
        <div className="border-t border-gray-700 pt-8 text-xs text-gray-500 space-y-2">
          <p>
            <strong className="text-gray-400">Affiliate Disclosure:</strong> BestPickZone
            participates in the Amazon Services LLC Associates Program. As an Amazon Associate I earn from qualifying purchases. When you purchase
            through links on this site, we may earn a commission at no extra cost to you.
            Our recommendations are based on product suitability and reader fit — never
            commission rates.
          </p>
          <p>Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates.</p>
          <p className="flex flex-wrap gap-4 text-sm text-gray-300">
            <Link href="/deals" className="underline hover:text-white">Find a product</Link>
            <Link href="/deal-alerts" className="underline hover:text-white">Watchlist & alerts</Link>
            <a href="https://winblackfriday.com/deal-checker" className="underline hover:text-white">Check a discount</a>
            <Link href="/about" className="underline hover:text-white">About</Link>
            <Link href="/how-we-pick" className="underline hover:text-white">How we pick</Link>
            <Link href="/disclosure" className="underline hover:text-white">Affiliate disclosure</Link>
            <Link href="/privacy" className="underline hover:text-white">Privacy and cookies</Link>
            <a href="https://www.amazon.com/shop/althcu" target="_blank" rel="sponsored noopener" className="underline hover:text-white">Shop BestPickZone on Amazon</a>
          </p>
          <p><Link href="/es" lang="es" hrefLang="es" className="hover:text-yellow-400">Guías en español</Link></p>
          <p className="mt-4">© {year} BestPickZone. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
