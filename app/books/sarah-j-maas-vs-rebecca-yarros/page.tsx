import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('sarah-j-maas-vs-rebecca-yarros'), '/books/sarah-j-maas-vs-rebecca-yarros')
export default function Page() { return <ResearchedBuyingGuide slug="sarah-j-maas-vs-rebecca-yarros" /> }
