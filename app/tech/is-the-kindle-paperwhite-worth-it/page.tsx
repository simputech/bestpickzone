import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('is-the-kindle-paperwhite-worth-it'), '/tech/is-the-kindle-paperwhite-worth-it')
export default function Page() { return <ResearchedBuyingGuide slug="is-the-kindle-paperwhite-worth-it" /> }
