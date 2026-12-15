import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('colleen-hoover-vs-emily-henry'), '/books/colleen-hoover-vs-emily-henry')
export default function Page() { return <ResearchedBuyingGuide slug="colleen-hoover-vs-emily-henry" /> }
