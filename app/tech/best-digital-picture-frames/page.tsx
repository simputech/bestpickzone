import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-digital-picture-frames'), '/tech/best-digital-picture-frames')
export default function Page() { return <ResearchedBuyingGuide slug="best-digital-picture-frames" /> }
