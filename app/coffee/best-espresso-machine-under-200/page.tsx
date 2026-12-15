import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-espresso-machine-under-200'), '/coffee/best-espresso-machine-under-200')
export default function Page() { return <ResearchedBuyingGuide slug="best-espresso-machine-under-200" /> }
