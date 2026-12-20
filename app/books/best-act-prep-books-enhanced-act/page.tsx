import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-act-prep-books-enhanced-act'), '/books/best-act-prep-books-enhanced-act')
export default function Page() { return <ResearchedBuyingGuide slug="best-act-prep-books-enhanced-act" /> }
