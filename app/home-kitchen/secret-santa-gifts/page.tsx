import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('secret-santa-gifts'), '/home-kitchen/secret-santa-gifts')
export default function Page() { return <ResearchedBuyingGuide slug="secret-santa-gifts" /> }
