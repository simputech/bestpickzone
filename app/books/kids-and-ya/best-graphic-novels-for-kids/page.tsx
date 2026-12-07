import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-graphic-novels-for-kids'), '/books/kids-and-ya/best-graphic-novels-for-kids')
export default function Page() { return <ResearchedBuyingGuide slug="best-graphic-novels-for-kids" /> }
