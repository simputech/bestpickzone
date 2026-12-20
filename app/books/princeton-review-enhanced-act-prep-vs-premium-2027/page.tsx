import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('princeton-review-enhanced-act-prep-vs-premium-2027'), '/books/princeton-review-enhanced-act-prep-vs-premium-2027')
export default function Page() { return <ResearchedBuyingGuide slug="princeton-review-enhanced-act-prep-vs-premium-2027" /> }
