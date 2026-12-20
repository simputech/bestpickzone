import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('princeton-review-sat-premium-prep-vs-sat-prep-2027'), '/books/princeton-review-sat-premium-prep-vs-sat-prep-2027')
export default function Page() { return <ResearchedBuyingGuide slug="princeton-review-sat-premium-prep-vs-sat-prep-2027" /> }
