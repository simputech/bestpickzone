// "Our picks at a glance" box shown near the top of selected buying guides.
// It reuses the Amazon links already written into the guide, in the order the
// guide recommends them, so readers can act without scrolling.

export type QuickPick = { name: string; href: string; search: boolean; label?: string; note?: string }

// Pages with the most visits (Vercel Web Analytics, Dec 5-13, 2026).
export const QUICK_PICK_PATHS = new Set([
  '/tech/which-kindle-to-buy',
  '/tech/best-portable-power-banks',
  '/tech/best-laptops-for-college-students',
  '/coffee/best-milk-frothers',
  '/home-kitchen/best-products-for-your-dorm-room',
  '/books/best-books-of-all-time',
  '/books/best-history-books',
  '/books/best-leadership-books',
  '/books/best-middle-grade-books',
  '/books/best-ww2-books',
  '/books/best-books-for-girls-ages-8-12',
  '/books/best-books-for-reluctant-readers',
  '/books/best-books-if-you-loved-harry-potter',
  '/books/best-james-patterson-books',
  '/books/reader-picks/best-books-like-da-vinci-code',
  '/books/reader-picks/best-action-adventure-books-for-men',
  '/books/genre-fiction/best-military-fiction-books',
  '/books/best-books-for-high-school-students',
])

const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&#39;|&rsquo;|&#8217;/g, '’').replace(/&quot;/g, '"').replace(/<[^>]+>/g, '').trim()

export function extractQuickPicks(html: string, max = 3): QuickPick[] {
  const picks: QuickPick[] = []
  const seen = new Set<string>()
  const re = /<a\s+([^>]*?)href="(https:\/\/www\.amazon\.com\/[^"]+)"([^>]*)>([\s\S]*?)<\/a>/gi
  // When a guide names at least three picks, show those and skip passing mentions.
  const namedOnly = new Set(html.match(/data-pick-name="[^"]+"/g) ?? []).size >= max
  let m: RegExpExecArray | null
  while ((m = re.exec(html)) && picks.length < max) {
    const attrs = m[1] + m[3]
    const href = decode(m[2])
    const named = /data-product-name="([^"]+)"/.exec(attrs)?.[1]
    // Optional editor-set label ("Best overall") and one-line reason for the box.
    const label = /data-pick-label="([^"]+)"/.exec(attrs)?.[1]
    const note = /data-pick-note="([^"]+)"/.exec(attrs)?.[1]
    const shown = /data-pick-name="([^"]+)"/.exec(attrs)?.[1]
    if (namedOnly && !shown) continue
    // "Jane Eyre Charlotte Bronte book" is a search phrase, so use the words on the page.
    let name = decode(shown ?? (named && !/ book$/.test(named) ? named : undefined) ?? m[4])
      .replace(/^(Search Amazon for|See|Check|Shop|Buy)\s+/i, '')
      .replace(/\s+on Amazon$/i, '')
      .replace(/,\s*translated by .*$/i, '')
      .replace(/\s+(novel editions|novel|editions|translations|configurations)$/i, '')
      .trim()
    const search = /amazon\.com\/s\?/.test(href)
    const key = name.toLowerCase()
    if (!name || name.length > 90 || seen.has(key) || seen.has(href)) continue
    seen.add(key)
    seen.add(href)
    picks.push({ name, href, search, ...(label ? { label: decode(label) } : {}), ...(note ? { note: decode(note) } : {}) })
  }
  return picks
}


export default function QuickPicks({ picks, slug }: { picks: QuickPick[]; slug: string }) {
  if (picks.length < 2) return null
  return <section aria-label="Our picks at a glance" className="my-7 rounded-2xl border-2 border-amber-300 bg-white p-5 shadow-sm md:p-6">
    <h2 className="text-xl font-extrabold text-slate-900">Our picks at a glance</h2>
    <ul className="mt-4 grid gap-3 sm:grid-cols-3">
      {picks.map((p, i) => <li key={p.href} className="flex flex-col justify-between rounded-xl border border-gray-200 bg-amber-50/40 p-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-700">{p.label ?? 'Recommended'}</p>
          <p className="mt-1 font-semibold leading-snug text-slate-900">{p.name}</p>
          {p.note && <p className="mt-1 text-sm leading-snug text-gray-700">{p.note}</p>}
        </div>
        <a href={p.href} target="_blank" rel="sponsored nofollow noopener" data-affiliate-placement={`${slug}-quick-pick-${i + 1}`} data-product-name={p.name} className="mt-3 inline-block rounded-lg bg-amber-400 px-4 py-2 text-center text-sm font-bold text-slate-950 hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700">
          {p.search ? 'Search on Amazon' : 'Check price on Amazon'}
        </a>
      </li>)}
    </ul>
    <p className="mt-3 text-xs text-gray-600">Affiliate links. The reasons for each pick are in the guide below.</p>
  </section>
}

// Slim bar pinned to the bottom of the screen on phones, linking the guide's first pick.
export function MobileBuyBar({ pick, slug }: { pick?: QuickPick; slug: string }) {
  if (!pick) return null
  return <>
    <div aria-hidden="true" className="h-20 md:hidden" />
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-amber-300 bg-white/95 px-4 py-3 shadow-[0_-4px_12px_rgba(0,0,0,0.08)] backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-xl items-center gap-3">
        <p className="min-w-0 flex-1 text-sm leading-tight text-slate-900"><span className="block text-xs font-bold uppercase tracking-wider text-amber-700">Top pick</span><span className="block truncate font-semibold">{pick.name}</span></p>
        <a href={pick.href} target="_blank" rel="sponsored nofollow noopener" data-affiliate-placement={`${slug}-mobile-bar`} data-product-name={pick.name} className="shrink-0 rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-amber-300">{pick.search ? 'See on Amazon' : 'Check price'}</a>
      </div>
    </div>
  </>
}
