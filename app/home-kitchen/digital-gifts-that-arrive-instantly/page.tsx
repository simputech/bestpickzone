import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('digital-gifts-that-arrive-instantly'), '/home-kitchen/digital-gifts-that-arrive-instantly')
export default function Page() { return <ResearchedBuyingGuide slug="digital-gifts-that-arrive-instantly" /> }
