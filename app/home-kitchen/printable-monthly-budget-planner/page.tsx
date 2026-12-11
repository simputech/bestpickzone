import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('printable-monthly-budget-planner'), '/home-kitchen/printable-monthly-budget-planner')
export default function Page() { return <ResearchedBuyingGuide slug="printable-monthly-budget-planner" /> }
