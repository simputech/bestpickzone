import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-noise-cancelling-headphones'), '/tech/best-noise-cancelling-headphones')
export default function Page() { return <ResearchedBuyingGuide slug="best-noise-cancelling-headphones" /> }
