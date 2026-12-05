import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('which-kindle-to-buy'), '/tech/which-kindle-to-buy')
export default function Page() { return <ResearchedBuyingGuide slug="which-kindle-to-buy" /> }
