import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('coffee-gifts-under-25-and-50'), '/coffee/coffee-gifts-under-25-and-50')
export default function Page() { return <ResearchedBuyingGuide slug="coffee-gifts-under-25-and-50" /> }
