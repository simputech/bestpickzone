import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('apush-prep-books-barrons-vs-princeton-review'), '/books/apush-prep-books-barrons-vs-princeton-review')
export default function Page() { return <ResearchedBuyingGuide slug="apush-prep-books-barrons-vs-princeton-review" /> }
