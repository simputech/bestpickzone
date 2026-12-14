import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('valentines-day-desk-gifts'), '/wfh/valentines-day-desk-gifts')
export default function Page() { return <ResearchedBuyingGuide slug="valentines-day-desk-gifts" /> }
