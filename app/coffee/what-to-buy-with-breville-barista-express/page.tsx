import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('what-to-buy-with-breville-barista-express'), '/coffee/what-to-buy-with-breville-barista-express')
export default function Page() { return <ResearchedBuyingGuide slug="what-to-buy-with-breville-barista-express" /> }
