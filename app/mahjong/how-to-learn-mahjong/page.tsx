import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('how-to-learn-mahjong'), '/mahjong/how-to-learn-mahjong')
export default function Page() { return <ResearchedBuyingGuide slug="how-to-learn-mahjong" /> }
