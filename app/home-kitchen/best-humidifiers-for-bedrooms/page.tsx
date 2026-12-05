import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-humidifiers-for-bedrooms'), '/home-kitchen/best-humidifiers-for-bedrooms')
export default function Page() { return <ResearchedBuyingGuide slug="best-humidifiers-for-bedrooms" /> }
