import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('gifts-for-wife-who-plays-tennis'), '/home-kitchen/gifts-for-wife-who-plays-tennis')
export default function Page() { return <ResearchedBuyingGuide slug="gifts-for-wife-who-plays-tennis" /> }
