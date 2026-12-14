// Kindle and Audible versions of a book, as Amazon searches with our tag.
// Many readers want the e-book or audiobook rather than the print edition.
export default function BookFormatLinks({ title, author, partnerTag, placement }: { title: string; author: string; partnerTag: string; placement: string }) {
  const q = encodeURIComponent(`${title} ${author}`).replace(/%20/g, '+')
  const formats = [
    { label: 'Kindle edition', href: `https://www.amazon.com/s?k=${q}&i=digital-text&tag=${partnerTag}` },
    { label: 'Audible audiobook', href: `https://www.amazon.com/s?k=${q}&i=audible&tag=${partnerTag}` },
  ]
  return <p className="-mt-2 mb-2 flex flex-wrap items-center gap-2 text-sm text-gray-700">
    <span className="font-semibold">Other formats:</span>
    {formats.map(f => <a key={f.label} href={f.href} target="_blank" rel="sponsored nofollow noopener noreferrer" data-affiliate-placement={`${placement}-${f.label.split(' ')[0].toLowerCase()}`} data-product-name={`${title} (${f.label})`} data-product-category="books" className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 font-semibold text-amber-900 hover:bg-amber-100">{f.label} <span className="font-normal">(Amazon search)</span></a>)}
  </p>
}
