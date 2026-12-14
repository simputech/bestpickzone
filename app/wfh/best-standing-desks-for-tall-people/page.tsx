import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-standing-desks-for-tall-people'), '/wfh/best-standing-desks-for-tall-people')
export default function Page() { return <ResearchedBuyingGuide slug="best-standing-desks-for-tall-people" /> }
