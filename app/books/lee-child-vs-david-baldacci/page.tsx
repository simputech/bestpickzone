import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('lee-child-vs-david-baldacci'), '/books/lee-child-vs-david-baldacci')
export default function Page() { return <ResearchedBuyingGuide slug="lee-child-vs-david-baldacci" /> }
