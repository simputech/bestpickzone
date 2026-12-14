import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('gifts-for-readers-by-budget'), '/books/gifts-for-readers-by-budget')
export default function Page() { return <ResearchedBuyingGuide slug="gifts-for-readers-by-budget" /> }
