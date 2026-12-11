import { withSeo } from '@/lib/seo-metadata'
import ResearchedBuyingGuide from '@/components/article/ResearchedBuyingGuide'
import { buyingGuideMetadata } from '@/lib/buying-guides'
export const metadata = withSeo(buyingGuideMetadata('free-printable-2027-calendars'), '/home-kitchen/free-printable-2027-calendars')
export default function Page() { return <ResearchedBuyingGuide slug="free-printable-2027-calendars" /> }
