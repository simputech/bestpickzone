import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('white-elephant-gift-ideas'), '/home-kitchen/white-elephant-gift-ideas')
export default function Page() { return <ResearchedBuyingGuide slug="white-elephant-gift-ideas" /> }
