import RelatedComparisons from '@/components/article/RelatedComparisons'
import { getSectionLinks } from '@/lib/related-links'

export default function SectionLayout({ children }: { children: React.ReactNode }) {
  const { hub, links } = getSectionLinks('tech')
  return (
    <>
      {children}
      <RelatedComparisons sectionName="tech" hub={hub} links={links} />
    </>
  )
}
