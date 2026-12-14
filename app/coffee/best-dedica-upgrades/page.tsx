import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-dedica-upgrades'), '/coffee/best-dedica-upgrades')
export default function Page() { return <ResearchedBuyingGuide slug="best-dedica-upgrades" /> }
