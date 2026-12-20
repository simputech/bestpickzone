import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('breville-barista-touch-vs-delonghi-rivelia'), '/coffee/breville-barista-touch-vs-delonghi-rivelia')
export default function Page() { return <ResearchedBuyingGuide slug="breville-barista-touch-vs-delonghi-rivelia" /> }
