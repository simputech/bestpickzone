import ChristmasStrip from '@/components/article/ChristmasStrip'
import RelatedComparisons from '@/components/article/RelatedComparisons'
import { getSectionLinks } from '@/lib/related-links'

export default function SectionLayout({ children }: { children: React.ReactNode }) {
  const { hub, links } = getSectionLinks('coffee')
  return (
    <>
      {children}
      <ChristmasStrip />
      <RelatedComparisons sectionName="coffee" hub={hub} links={links} />
    </>
  )
}
