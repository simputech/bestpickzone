import Link from 'next/link'

// Reading trials and gift memberships, shown under every book list.
export default function BookTrialLinks() {
  return (
    <aside aria-label="Read or listen for less" className="mx-auto my-8 max-w-4xl rounded-2xl border border-amber-200 bg-amber-50 p-5">
      <h2 className="text-lg font-extrabold text-slate-900">Read or listen for less</h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        <li><Link href="/amazon-offers/kindle-unlimited-free-trial-reading-test" className="font-semibold text-teal-800 underline">Kindle Unlimited trial</Link>: check that the books you want are in the catalog first.</li>
        <li><Link href="/amazon-offers/audible-standard-free-trial" className="font-semibold text-teal-800 underline">Audible Standard trial</Link>: listen to a selection while you commute.</li>
        <li><Link href="/amazon-offers/audible-12-month-gift-membership" className="font-semibold text-teal-800 underline">Audible gift membership</Link>: a gift they choose themselves.</li>
        <li><Link href="/tech/which-kindle-to-buy" className="font-semibold text-teal-800 underline">Which Kindle to buy</Link>: compare every 2026 model.</li>
      </ul>
    </aside>
  )
}
