import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('delonghi-rivelia-vs-magnifica-evo'), '/coffee/delonghi-rivelia-vs-magnifica-evo')
export default function Page() { return <ResearchedBuyingGuide slug="delonghi-rivelia-vs-magnifica-evo" /> }
