import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-ap-prep-books'), '/books/best-ap-prep-books')
export default function Page() { return <ResearchedBuyingGuide slug="best-ap-prep-books" /> }
