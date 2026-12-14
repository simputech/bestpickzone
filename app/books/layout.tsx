import EReaderLinks from '@/components/article/EReaderLinks'
import RelatedComparisons from '@/components/article/RelatedComparisons'
import { getSectionLinks } from '@/lib/related-links'

export default function BooksLayout({ children }: { children: React.ReactNode }) {
  const { hub, links } = getSectionLinks('books')
  return (
    <>
      {children}
      <RelatedComparisons sectionName="book" heading="Related book lists" hub={hub} links={links} />
      <EReaderLinks />
    </>
  )
}
