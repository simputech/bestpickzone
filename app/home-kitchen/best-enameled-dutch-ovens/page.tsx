import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-enameled-dutch-ovens'), '/home-kitchen/best-enameled-dutch-ovens')
export default function Page() { return <ResearchedBuyingGuide slug="best-enameled-dutch-ovens" /> }
