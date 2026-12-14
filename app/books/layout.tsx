import EReaderLinks from '@/components/article/EReaderLinks'

export default function BooksLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <EReaderLinks />
    </>
  )
}
