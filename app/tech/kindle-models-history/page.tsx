import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('kindle-models-history'), '/tech/kindle-models-history')
export default function Page() { return <ResearchedBuyingGuide slug="kindle-models-history" /> }
