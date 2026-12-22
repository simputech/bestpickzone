import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('books-like-lessons-in-chemistry'), '/books/books-like-lessons-in-chemistry')
export default function Page() { return <ResearchedBuyingGuide slug="books-like-lessons-in-chemistry" /> }
