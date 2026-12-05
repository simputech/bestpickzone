import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-book-lights-for-reading-in-bed'), '/books/reader-picks/best-book-lights-for-reading-in-bed')
export default function Page() { return <ResearchedBuyingGuide slug="best-book-lights-for-reading-in-bed" /> }
