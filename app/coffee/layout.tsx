import ChristmasStrip from '@/components/article/ChristmasStrip'
import PageFaqs from '@/components/article/PageFaqs'
import RelatedComparisons from '@/components/article/RelatedComparisons'
import { getSectionLinks } from '@/lib/related-links'

export default function SectionLayout({ children }: { children: React.ReactNode }) {
  const { hub, links } = getSectionLinks('coffee')
  return (
    <>
      {children}
      <ChristmasStrip />
      <PageFaqs />
      <RelatedComparisons sectionName="coffee" hub={hub} links={links} />
    </>
  )
}
