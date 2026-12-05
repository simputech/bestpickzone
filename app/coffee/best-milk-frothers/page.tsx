import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('best-milk-frothers'), '/coffee/best-milk-frothers')
export default function Page() { return <ResearchedBuyingGuide slug="best-milk-frothers" /> }
