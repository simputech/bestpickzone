import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('printable-wedding-planning-binder'), '/home-kitchen/printable-wedding-planning-binder')
export default function Page() { return <ResearchedBuyingGuide slug="printable-wedding-planning-binder" /> }
