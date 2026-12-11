import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('last-minute-christmas-gifts-that-arrive-in-time'), '/home-kitchen/last-minute-christmas-gifts-that-arrive-in-time')
export default function Page() { return <ResearchedBuyingGuide slug="last-minute-christmas-gifts-that-arrive-in-time" /> }
