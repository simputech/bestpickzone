import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('ap-english-literature-prep-books-barrons-vs-princeton-review'), '/books/ap-english-literature-prep-books-barrons-vs-princeton-review')
export default function Page() { return <ResearchedBuyingGuide slug="ap-english-literature-prep-books-barrons-vs-princeton-review" /> }
