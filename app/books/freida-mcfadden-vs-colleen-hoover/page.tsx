import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('freida-mcfadden-vs-colleen-hoover'), '/books/freida-mcfadden-vs-colleen-hoover')
export default function Page() { return <ResearchedBuyingGuide slug="freida-mcfadden-vs-colleen-hoover" /> }
