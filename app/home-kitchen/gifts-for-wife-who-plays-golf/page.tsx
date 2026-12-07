import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('gifts-for-wife-who-plays-golf'), '/home-kitchen/gifts-for-wife-who-plays-golf')
export default function Page() { return <ResearchedBuyingGuide slug="gifts-for-wife-who-plays-golf" /> }
