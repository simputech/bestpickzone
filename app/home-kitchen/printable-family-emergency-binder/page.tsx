import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('printable-family-emergency-binder'), '/home-kitchen/printable-family-emergency-binder')
export default function Page() { return <ResearchedBuyingGuide slug="printable-family-emergency-binder" /> }
