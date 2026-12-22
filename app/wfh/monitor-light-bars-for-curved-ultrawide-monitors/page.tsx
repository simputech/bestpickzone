import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('monitor-light-bars-for-curved-ultrawide-monitors'), '/wfh/monitor-light-bars-for-curved-ultrawide-monitors')
export default function Page() { return <ResearchedBuyingGuide slug="monitor-light-bars-for-curved-ultrawide-monitors" /> }
