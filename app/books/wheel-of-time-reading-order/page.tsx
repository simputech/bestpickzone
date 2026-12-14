import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('wheel-of-time-reading-order'), '/books/wheel-of-time-reading-order')
export default function Page() { return <ResearchedBuyingGuide slug="wheel-of-time-reading-order" /> }
