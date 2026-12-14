import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-books-we-recommended-in-2026'), '/books/best-books-we-recommended-in-2026')
export default function Page() { return <ResearchedBuyingGuide slug="best-books-we-recommended-in-2026" /> }
