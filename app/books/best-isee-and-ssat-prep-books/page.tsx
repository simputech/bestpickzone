import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-isee-and-ssat-prep-books'), '/books/best-isee-and-ssat-prep-books')
export default function Page() { return <ResearchedBuyingGuide slug="best-isee-and-ssat-prep-books" /> }
