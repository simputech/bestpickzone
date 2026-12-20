import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('ap-biology-prep-books-barrons-vs-princeton-review'), '/books/ap-biology-prep-books-barrons-vs-princeton-review')
export default function Page() { return <ResearchedBuyingGuide slug="ap-biology-prep-books-barrons-vs-princeton-review" /> }
