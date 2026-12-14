import RelatedComparisons from '@/components/article/RelatedComparisons'
import { getSectionLinks } from '@/lib/related-links'

export default function SectionLayout({ children }: { children: React.ReactNode }) {
  const { hub, links } = getSectionLinks('wfh')
  return (
    <>
      {children}
      <RelatedComparisons sectionName="work-from-home" hub={hub} links={links} />
    </>
  )
}
