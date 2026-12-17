import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('books-like-the-women-kristin-hannah'), '/books/books-like-the-women-kristin-hannah')
export default function Page() { return <ResearchedBuyingGuide slug="books-like-the-women-kristin-hannah" /> }
