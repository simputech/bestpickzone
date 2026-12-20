import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('official-digital-sat-study-guide-worth-it'), '/books/official-digital-sat-study-guide-worth-it')
export default function Page() { return <ResearchedBuyingGuide slug="official-digital-sat-study-guide-worth-it" /> }
