import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('mahjong-gifts'), '/mahjong/mahjong-gifts')
export default function Page() { return <ResearchedBuyingGuide slug="mahjong-gifts" /> }
