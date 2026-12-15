import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('desk-setup-under-300'), '/wfh/desk-setup-under-300')
export default function Page() { return <ResearchedBuyingGuide slug="desk-setup-under-300" /> }
