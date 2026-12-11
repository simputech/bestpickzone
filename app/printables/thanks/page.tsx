import Link from 'next/link'
import { isPrintable, looksLikeKey, printables } from '@/lib/printables'

export const dynamic = 'force-dynamic'
export const metadata = {
  title: 'Your Printable Download',
  robots: { index: false, follow: false },
  referrer: 'no-referrer' as const,
}

export default function Page({ searchParams }: { searchParams: { product?: string; k?: string } }) {
  const slug = searchParams.product
  const k = searchParams.k
  if (!isPrintable(slug) || !looksLikeKey(k)) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16">
        <h1 className="text-3xl font-bold">This download link is not complete</h1>
        <p className="mt-4 text-gray-700">Open the page Stripe sent you to after checkout, with its full address, to download your printable.</p>
      </main>
    )
  }
  const item = printables[slug]
  const href = `/api/printables/download?product=${encodeURIComponent(slug)}&k=${encodeURIComponent(k)}`
  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-3xl font-bold">Thank you. Your {item.title} is ready.</h1>
      <p className="mt-4 text-gray-700">Download the PDF and save it to your computer. It prints on US Letter paper; choose actual size or 100% in the print dialog.</p>
      <p className="mt-8">
        <a href={href} className="inline-block rounded-lg bg-teal-700 px-6 py-3 font-semibold text-white hover:bg-teal-800">Download the PDF</a>
      </p>
      <p className="mt-8 text-sm text-gray-600">Bookmark this page if you want to download the file again later. The PDF is for your own personal use.</p>
      <p className="mt-4 text-sm"><Link href={item.guide} className="underline">Back to the {item.title} guide</Link></p>
    </main>
  )
}
