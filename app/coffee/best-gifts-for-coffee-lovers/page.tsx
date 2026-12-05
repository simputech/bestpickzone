import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-gifts-for-coffee-lovers'), '/coffee/best-gifts-for-coffee-lovers')
export default function Page() { return <ResearchedBuyingGuide slug="best-gifts-for-coffee-lovers" /> }
