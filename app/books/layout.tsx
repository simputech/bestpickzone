import BookTrialLinks from '@/components/article/BookTrialLinks'
import ChristmasStrip from '@/components/article/ChristmasStrip'
import PageFaqs from '@/components/article/PageFaqs'
import EReaderLinks from '@/components/article/EReaderLinks'
import RelatedComparisons from '@/components/article/RelatedComparisons'
import { getSectionLinks } from '@/lib/related-links'

export default function BooksLayout({ children }: { children: React.ReactNode }) {
  const { hub, links } = getSectionLinks('books')
  return (
    <>
      {children}
      <PageFaqs />
      <BookTrialLinks />
      <ChristmasStrip />
      <RelatedComparisons sectionName="book" heading="Related book lists" hub={hub} links={links} />
      <EReaderLinks />
    </>
  )
}
