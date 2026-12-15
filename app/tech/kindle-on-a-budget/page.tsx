import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('kindle-on-a-budget'), '/tech/kindle-on-a-budget')
export default function Page() { return <ResearchedBuyingGuide slug="kindle-on-a-budget" /> }
