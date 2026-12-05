import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-portable-power-banks'), '/tech/best-portable-power-banks')
export default function Page() { return <ResearchedBuyingGuide slug="best-portable-power-banks" /> }
