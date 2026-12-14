import ChristmasStrip from '@/components/article/ChristmasStrip'
import PageFaqs from '@/components/article/PageFaqs'
import RelatedComparisons from '@/components/article/RelatedComparisons'
import { getSectionLinks } from '@/lib/related-links'

export default function SectionLayout({ children }: { children: React.ReactNode }) {
  const { hub, links } = getSectionLinks('wfh')
  return (
    <>
      {children}
      <ChristmasStrip />
      <PageFaqs />
      <RelatedComparisons sectionName="work-from-home" hub={hub} links={links} />
    </>
  )
}
