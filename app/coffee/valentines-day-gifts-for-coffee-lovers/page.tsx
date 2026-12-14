import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('valentines-day-gifts-for-coffee-lovers'), '/coffee/valentines-day-gifts-for-coffee-lovers')
export default function Page() { return <ResearchedBuyingGuide slug="valentines-day-gifts-for-coffee-lovers" /> }
