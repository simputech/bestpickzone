import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('2027-reading-challenge'), '/books/2027-reading-challenge')
export default function Page() { return <ResearchedBuyingGuide slug="2027-reading-challenge" /> }
