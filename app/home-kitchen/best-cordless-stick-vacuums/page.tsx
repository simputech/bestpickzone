import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-cordless-stick-vacuums'), '/home-kitchen/best-cordless-stick-vacuums')
export default function Page() { return <ResearchedBuyingGuide slug="best-cordless-stick-vacuums" /> }
