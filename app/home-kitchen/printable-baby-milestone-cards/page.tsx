import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('printable-baby-milestone-cards'), '/home-kitchen/printable-baby-milestone-cards')
export default function Page() { return <ResearchedBuyingGuide slug="printable-baby-milestone-cards" /> }
