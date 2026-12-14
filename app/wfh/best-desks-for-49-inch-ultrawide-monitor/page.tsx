import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-desks-for-49-inch-ultrawide-monitor'), '/wfh/best-desks-for-49-inch-ultrawide-monitor')
export default function Page() { return <ResearchedBuyingGuide slug="best-desks-for-49-inch-ultrawide-monitor" /> }
