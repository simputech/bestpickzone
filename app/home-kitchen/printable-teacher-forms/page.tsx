import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('printable-teacher-forms'), '/home-kitchen/printable-teacher-forms')
export default function Page() { return <ResearchedBuyingGuide slug="printable-teacher-forms" /> }
