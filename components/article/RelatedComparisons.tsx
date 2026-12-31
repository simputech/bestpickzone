'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

type RelatedLink = { href: string; title: string }

const STOP = new Set(['best', 'vs', 'for', 'the', 'and', 'with', 'your', 'to', 'of', 'a', 'in', 'buy', 'what', 'which', 'under', 'ebay', 'used', 'books', 'book', 'novels', 'reads'])

function words(path: string) {
  return (path.split('/').pop() ?? '').split('-').filter((w) => w.length > 1 && !STOP.has(w))
}

export default function RelatedComparisons({
  sectionName,
  heading,
  hub,
  links,
}: {
  sectionName: string
  heading?: string
  hub: RelatedLink
  links: RelatedLink[]
}) {
  const pathname = (usePathname() ?? '').replace(/\/$/, '')
  if (!links.some((link) => link.href === pathname)) return null

  const mine = new Set(words(pathname))
  const picks = links
    .filter((link) => link.href !== pathname)
    .map((link, index) => {
      const shared = words(link.href).filter((w) => mine.has(w)).length
      const isComparison = link.href.includes('-vs-') ? 1 : 0
      return { link, score: shared * 3 + isComparison, index }
    })
    // Exam prep books only belong beside other exam prep books.
    .filter((item) => item.score >= 3 || !/(\/|-)(ap|apush|sat|act|prep|exam)-/.test(item.link.href))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, 6)
    .map((item) => item.link)

  return (
    <section aria-labelledby="related-comparisons-heading" className="mx-auto w-full max-w-4xl px-4 pb-12 pt-4">
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <h2 id="related-comparisons-heading" className="text-xl font-bold text-slate-900">
          {heading ?? `More ${sectionName} comparisons and guides`}
        </h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          <li>
            <Link href={hub.href} className="font-semibold text-blue-700 hover:underline">
              {hub.title}
            </Link>
          </li>
          {picks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-blue-700 hover:underline">
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
