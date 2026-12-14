import Link from 'next/link'

export default function EReaderLinks() {
  return (
    <aside aria-labelledby="ereader-links-heading" className="mx-auto w-full max-w-4xl px-4 pb-12 pt-4">
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
        <h2 id="ereader-links-heading" className="text-xl font-bold text-slate-900">
          Reading these on a Kindle?
        </h2>
        <p className="mt-2 text-slate-700">
          If you read a lot, an e-reader is easier on the eyes than a phone and holds thousands of books.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          <li>
            <Link href="/tech/which-kindle-to-buy" className="font-semibold text-blue-700 hover:underline">
              Which Kindle to buy
            </Link>
          </li>
          <li>
            <Link href="/tech/kindle-and-e-readers" className="text-blue-700 hover:underline">
              Kindle and e-reader guide
            </Link>
          </li>
        </ul>
      </div>
    </aside>
  )
}
