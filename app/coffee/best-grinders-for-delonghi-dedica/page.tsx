import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-grinders-for-delonghi-dedica'), '/coffee/best-grinders-for-delonghi-dedica')
export default function Page() { return <ResearchedBuyingGuide slug="best-grinders-for-delonghi-dedica" /> }
