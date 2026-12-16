import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('louise-penny-vs-ann-cleeves'), '/books/louise-penny-vs-ann-cleeves')
export default function Page() { return <ResearchedBuyingGuide slug="louise-penny-vs-ann-cleeves" /> }
