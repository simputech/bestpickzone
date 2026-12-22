import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('breville-oracle-jet-accessories'), '/coffee/breville-oracle-jet-accessories')
export default function Page() { return <ResearchedBuyingGuide slug="breville-oracle-jet-accessories" /> }
