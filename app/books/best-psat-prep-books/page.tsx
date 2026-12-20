import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-psat-prep-books'), '/books/best-psat-prep-books')
export default function Page() { return <ResearchedBuyingGuide slug="best-psat-prep-books" /> }
