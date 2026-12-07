import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-books-for-teenage-boys'), '/books/kids-and-ya/best-books-for-teenage-boys')
export default function Page() { return <ResearchedBuyingGuide slug="best-books-for-teenage-boys" /> }
