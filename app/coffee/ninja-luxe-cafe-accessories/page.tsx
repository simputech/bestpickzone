import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('ninja-luxe-cafe-accessories'), '/coffee/ninja-luxe-cafe-accessories')
export default function Page() { return <ResearchedBuyingGuide slug="ninja-luxe-cafe-accessories" /> }
