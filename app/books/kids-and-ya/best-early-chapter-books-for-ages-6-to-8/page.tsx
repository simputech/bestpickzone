import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-early-chapter-books-for-ages-6-to-8'), '/books/kids-and-ya/best-early-chapter-books-for-ages-6-to-8')
export default function Page() { return <ResearchedBuyingGuide slug="best-early-chapter-books-for-ages-6-to-8" /> }
