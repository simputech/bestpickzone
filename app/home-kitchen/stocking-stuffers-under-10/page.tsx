import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('stocking-stuffers-under-10'), '/home-kitchen/stocking-stuffers-under-10')
export default function Page() { return <ResearchedBuyingGuide slug="stocking-stuffers-under-10" /> }
