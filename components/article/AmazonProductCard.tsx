import type { AmazonCreatorItem } from '@/lib/amazon-creators-api'
import AmazonProductImage from './AmazonProductImage'
import { verifiedAmazonProductUrl } from '@/lib/amazon-verified-asins'

export default function AmazonProductCard({ item, label, query, partnerTag, placement, note }: { item: AmazonCreatorItem | null; label: string; query: string; partnerTag: string; placement: string; note?: string }) {
  const verifiedUrl = item ? undefined : verifiedAmazonProductUrl(query, partnerTag)
  const isProduct = Boolean(item || verifiedUrl)
  const href = item?.detailPageURL || verifiedUrl || `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${encodeURIComponent(partnerTag)}`
  const linkProps = { href, target: '_blank', rel: 'sponsored nofollow noopener noreferrer', 'data-affiliate-placement': placement, 'data-product-name': label }
  return <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5" data-amazon-source={item ? 'creators-api' : verifiedUrl ? 'verified-asin' : 'fallback'} data-amazon-asin={item?.asin} data-amazon-fetched-at={item?.fetchedAt}>
    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-amber-900">{isProduct ? 'Amazon product' : 'Amazon search'} · affiliate link</p>
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
      {item?.imageUrl && <a {...linkProps} className="shrink-0 rounded-lg bg-white p-3" aria-label={`View ${label} on Amazon`}><AmazonProductImage src={item.imageUrl} alt={item.title || label} width={item.imageWidth} height={item.imageHeight} /></a>}
      <div className="min-w-0 w-full flex-1">
        <h3 className="break-words text-lg font-bold text-gray-900">{isProduct ? <a {...linkProps} className="underline decoration-amber-400 underline-offset-4">{item?.title || label}</a> : label}</h3>
        {note && <p className="mt-2 text-sm leading-relaxed text-gray-700">{note}</p>}
        <p className="mt-3 text-sm text-gray-700">Check Amazon for the current price, exact variant, seller and availability.</p>
        <a {...linkProps} className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-amber-400 px-5 py-3 text-center font-bold text-gray-900 hover:bg-amber-300">{isProduct ? 'View this item on Amazon' : 'Search Amazon for this item'}</a>
        <p className="mt-2 text-xs text-gray-600">{item ? 'Product details and image supplied by Amazon.' : verifiedUrl ? 'Live product data is unavailable right now. This card opens the Amazon product page we matched; check the price, variant and seller there.' : 'Live product data is unavailable or did not pass our match checks. This card opens Amazon search results; any dated listing check in the article is separate.'}</p>
      </div>
    </div>
  </div>
}
