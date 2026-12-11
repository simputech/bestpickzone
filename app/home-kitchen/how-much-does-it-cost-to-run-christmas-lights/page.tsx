import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('how-much-does-it-cost-to-run-christmas-lights'), '/home-kitchen/how-much-does-it-cost-to-run-christmas-lights')
export default function Page() { return <ResearchedBuyingGuide slug="how-much-does-it-cost-to-run-christmas-lights" /> }
