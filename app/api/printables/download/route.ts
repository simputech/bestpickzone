import { decryptPrintable } from '@/lib/printables'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const slug = url.searchParams.get('product') || ''
  const k = url.searchParams.get('k') || ''
  const pdf = await decryptPrintable(slug, k)
  const headers = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }
  if (!pdf) return new Response('This download link is not valid.', { status: 403, headers })
  return new Response(new Uint8Array(pdf), {
    status: 200,
    headers: {
      ...headers,
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${slug}.pdf"`,
      'Content-Length': String(pdf.length),
    },
  })
}
