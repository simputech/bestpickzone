import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-webcams-for-working-from-home'), '/wfh/best-webcams-for-working-from-home')
export default function Page() { return <ResearchedBuyingGuide slug="best-webcams-for-working-from-home" /> }
