import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('book-gifts-for-kids-by-age'), '/books/book-gifts-for-kids-by-age')
export default function Page() { return <ResearchedBuyingGuide slug="book-gifts-for-kids-by-age" /> }
