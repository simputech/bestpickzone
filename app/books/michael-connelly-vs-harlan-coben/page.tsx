import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('michael-connelly-vs-harlan-coben'), '/books/michael-connelly-vs-harlan-coben')
export default function Page() { return <ResearchedBuyingGuide slug="michael-connelly-vs-harlan-coben" /> }
