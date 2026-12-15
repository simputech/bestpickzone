import PageFaqs from '@/components/article/PageFaqs'

export default function SectionLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <PageFaqs />
    </>
  )
}
