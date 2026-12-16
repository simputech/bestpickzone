import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-coffee-beans-for-espresso'), '/coffee/best-coffee-beans-for-espresso')
export default function Page() { return <ResearchedBuyingGuide slug="best-coffee-beans-for-espresso" /> }
