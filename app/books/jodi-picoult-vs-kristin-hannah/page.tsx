import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('jodi-picoult-vs-kristin-hannah'), '/books/jodi-picoult-vs-kristin-hannah')
export default function Page() { return <ResearchedBuyingGuide slug="jodi-picoult-vs-kristin-hannah" /> }
