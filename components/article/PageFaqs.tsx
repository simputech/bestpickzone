'use client'
import { usePathname } from 'next/navigation'
import { pageFaqs } from '@/lib/page-faqs'
import { buildFaqJsonLd } from '@/components/seo/FaqJsonLd'

export default function PageFaqs() {
  const path = (usePathname() ?? '').replace(/\/$/, '')
  const entry = pageFaqs[path]
  if (!entry) return null
  return (
    <section aria-label="Frequently asked questions" className="mx-auto my-10 max-w-4xl px-4">
      <p className="mb-4 rounded-xl border border-teal-200 bg-teal-50 p-4 font-semibold text-slate-900">{entry.bestFor}</p>
      <h2 className="text-2xl font-extrabold text-slate-900">Frequently asked questions</h2>
      <div className="mt-4 space-y-3">
        {entry.faqs.map((f) => (
          <details key={f.question} className="rounded-xl border border-gray-200 bg-white p-4">
            <summary className="cursor-pointer font-semibold text-slate-900">{f.question}</summary>
            <p className="mt-2 text-gray-700">{f.answer}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(entry.faqs)) }} />
    </section>
  )
}
