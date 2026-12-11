import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('printable-home-inventory-for-insurance'), '/home-kitchen/printable-home-inventory-for-insurance')
export default function Page() { return <ResearchedBuyingGuide slug="printable-home-inventory-for-insurance" /> }
