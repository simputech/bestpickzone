import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('brandon-sanderson-vs-patrick-rothfuss'), '/books/brandon-sanderson-vs-patrick-rothfuss')
export default function Page() { return <ResearchedBuyingGuide slug="brandon-sanderson-vs-patrick-rothfuss" /> }
