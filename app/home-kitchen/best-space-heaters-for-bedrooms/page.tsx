import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-space-heaters-for-bedrooms'), '/home-kitchen/best-space-heaters-for-bedrooms')
export default function Page() { return <ResearchedBuyingGuide slug="best-space-heaters-for-bedrooms" /> }
