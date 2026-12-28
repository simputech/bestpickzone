import { getAmazonBooks, searchAmazonProduct } from '@/lib/amazon-creators-api'
import AmazonBookCard from './AmazonBookCard'
import AmazonProductCard from './AmazonProductCard'
import AmazonContentDisclaimer from './AmazonContentDisclaimer'

const SITE_TAG = 'bpzmaq-20'

export default async function OrganicPilotProductCard({ query, label, asin, author }: { query: string; label: string; asin?: string; author?: string }) {
  // Request the site tag from Amazon itself. Preserve the vended URL unchanged.
  const book = asin && author ? (await getAmazonBooks([{ asin, title: label, author }], { partnerTag: SITE_TAG }))[label] : null
  const item = author ? null : await searchAmazonProduct(query, { partnerTag: SITE_TAG })
  return <div data-organic-pilot={SITE_TAG}>
    {book ? <AmazonBookCard item={book} trackingId="organic-pilot" /> : <AmazonProductCard item={item} label={label} query={query} partnerTag={SITE_TAG} placement="organic-pilot" />}
    <AmazonContentDisclaimer />
  </div>
}
