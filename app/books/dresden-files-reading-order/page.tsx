import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('dresden-files-reading-order'), '/books/dresden-files-reading-order')
export default function Page() { return <ResearchedBuyingGuide slug="dresden-files-reading-order" /> }
