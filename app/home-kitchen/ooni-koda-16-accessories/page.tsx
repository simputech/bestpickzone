import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('ooni-koda-16-accessories'), '/home-kitchen/ooni-koda-16-accessories')
export default function Page() { return <ResearchedBuyingGuide slug="ooni-koda-16-accessories" /> }
