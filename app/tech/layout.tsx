import ChristmasStrip from '@/components/article/ChristmasStrip'
import PageFaqs from '@/components/article/PageFaqs'
import KindleTrialLinks from '@/components/article/KindleTrialLinks'
import RelatedComparisons from '@/components/article/RelatedComparisons'
import { getSectionLinks } from '@/lib/related-links'

export default function SectionLayout({ children }: { children: React.ReactNode }) {
  const { hub, links } = getSectionLinks('tech')
  return (
    <>
      {children}
      <KindleTrialLinks />
      <ChristmasStrip />
      <PageFaqs />
      <RelatedComparisons sectionName="tech" hub={hub} links={links} />
    </>
  )
}
