import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('books-like-where-the-crawdads-sing'), '/books/books-like-where-the-crawdads-sing')
export default function Page() { return <ResearchedBuyingGuide slug="books-like-where-the-crawdads-sing" /> }
