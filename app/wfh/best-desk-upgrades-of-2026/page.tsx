import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-desk-upgrades-of-2026'), '/wfh/best-desk-upgrades-of-2026')
export default function Page() { return <ResearchedBuyingGuide slug="best-desk-upgrades-of-2026" /> }
