import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-heated-blankets'), '/home-kitchen/best-heated-blankets')
export default function Page() { return <ResearchedBuyingGuide slug="best-heated-blankets" /> }
