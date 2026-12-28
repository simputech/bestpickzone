import { PRINTABLE_PRICE, getPrintableOffer } from '@/lib/printable-offers'

type Offer = NonNullable<ReturnType<typeof getPrintableOffer>>

function BuyLink({ offer, placement, className }: { offer: Offer; placement: string; className: string }) {
  return <a href={offer.buyUrl} rel="nofollow noopener" data-guide-placement={placement} className={`inline-flex items-center justify-center rounded-2xl bg-teal-700 font-extrabold text-white shadow-lg transition-colors hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 ${className}`}>Buy the PDF: ${PRINTABLE_PRICE}</a>
}

/** The offer at the top of a paid printable's page. */
export default function PrintableOfferCard({ offer }: { offer: Offer }) {
  const schema = { '@context': 'https://schema.org', '@type': 'Product', name: `Printable ${offer.title}`, description: `${offer.summary} A ${offer.pages}-page printable PDF.`, image: 'https://bestpickzone.com/og-home-kitchen.png', brand: { '@type': 'Brand', name: 'BestPickZone' }, offers: { '@type': 'Offer', price: PRINTABLE_PRICE, priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: `https://bestpickzone.com${offer.path}` } }
  return <section aria-labelledby="offer-heading" className="mt-7 rounded-[2rem] border-2 border-teal-700 bg-white p-6 shadow-md md:p-9">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
      <div>
        <h2 id="offer-heading" className="text-2xl font-extrabold leading-tight text-slate-950 md:text-3xl">{offer.headline}</h2>
        <ul className="mt-5 space-y-3">{offer.points.map((point) => <li key={point} className="flex gap-3 text-lg leading-7 text-slate-800"><span aria-hidden="true" className="font-black text-teal-700">✓</span><span>{point}</span></li>)}</ul>
      </div>
      <div className="rounded-2xl bg-teal-50 p-6 text-center">
        <p className="font-semibold text-slate-700">{offer.title}</p>
        <p className="mt-1 text-5xl font-black text-slate-950">${PRINTABLE_PRICE}</p>
        <p className="mt-1 text-sm text-slate-600">{offer.pages}-page PDF, paid once</p>
        <BuyLink offer={offer} placement="printable_top" className="mt-5 w-full px-5 py-4 text-lg" />
        <p className="mt-3 text-sm leading-6 text-slate-600">Secure checkout by Stripe. No account needed.</p>
      </div>
    </div>
    <div className="mt-8 grid gap-8 border-t border-gray-200 pt-7 md:grid-cols-2">
      <div>
        <h3 className="text-lg font-bold text-slate-950">It is for you if</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">{offer.fit.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
      <div>
        <h3 className="text-lg font-bold text-slate-950">How it works</h3>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-700"><li>Pay on Stripe&apos;s secure page.</li><li>Your download page opens right away. Save the PDF.</li><li>Print it on US Letter paper, as often as you need for your own use.</li></ol>
      </div>
    </div>
  </section>
}

/** Buy button that stays at the bottom of a phone screen. */
export function PrintableBuyBar({ offer }: { offer: Offer }) {
  return <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 px-4 py-3 backdrop-blur md:hidden"><BuyLink offer={offer} placement="printable_sticky" className="w-full px-5 py-3 text-base" /></div>
}
