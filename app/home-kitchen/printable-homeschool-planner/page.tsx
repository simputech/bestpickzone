import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('printable-homeschool-planner'), '/home-kitchen/printable-homeschool-planner')
export default function Page() { return <ResearchedBuyingGuide slug="printable-homeschool-planner" /> }
