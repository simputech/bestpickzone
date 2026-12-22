import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('books-like-the-seven-husbands-of-evelyn-hugo'), '/books/books-like-the-seven-husbands-of-evelyn-hugo')
export default function Page() { return <ResearchedBuyingGuide slug="books-like-the-seven-husbands-of-evelyn-hugo" /> }
