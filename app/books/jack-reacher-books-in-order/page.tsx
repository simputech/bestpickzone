import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('jack-reacher-books-in-order'), '/books/jack-reacher-books-in-order')
export default function Page() { return <ResearchedBuyingGuide slug="jack-reacher-books-in-order" /> }
