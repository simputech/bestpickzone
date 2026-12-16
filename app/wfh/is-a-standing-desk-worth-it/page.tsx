import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('is-a-standing-desk-worth-it'), '/wfh/is-a-standing-desk-worth-it')
export default function Page() { return <ResearchedBuyingGuide slug="is-a-standing-desk-worth-it" /> }
