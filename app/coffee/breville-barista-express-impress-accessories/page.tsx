import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('breville-barista-express-impress-accessories'), '/coffee/breville-barista-express-impress-accessories')
export default function Page() { return <ResearchedBuyingGuide slug="breville-barista-express-impress-accessories" /> }
