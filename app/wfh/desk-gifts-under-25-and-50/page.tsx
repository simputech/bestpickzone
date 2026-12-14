import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('desk-gifts-under-25-and-50'), '/wfh/desk-gifts-under-25-and-50')
export default function Page() { return <ResearchedBuyingGuide slug="desk-gifts-under-25-and-50" /> }
