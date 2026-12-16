import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('john-grisham-vs-james-patterson'), '/books/john-grisham-vs-james-patterson')
export default function Page() { return <ResearchedBuyingGuide slug="john-grisham-vs-james-patterson" /> }
