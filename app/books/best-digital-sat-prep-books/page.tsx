import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-digital-sat-prep-books'), '/books/best-digital-sat-prep-books')
export default function Page() { return <ResearchedBuyingGuide slug="best-digital-sat-prep-books" /> }
