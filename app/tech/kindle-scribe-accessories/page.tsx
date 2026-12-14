import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('kindle-scribe-accessories'), '/tech/kindle-scribe-accessories')
export default function Page() { return <ResearchedBuyingGuide slug="kindle-scribe-accessories" /> }
