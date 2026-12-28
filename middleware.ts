import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import legacyRedirects from './lib/legacy-redirects.json'
import noindexPaths from './lib/noindex-paths.json'
import gonePaths from './lib/gone-paths.json'
import googleHiddenPaths from './lib/google-hidden-paths.json'
import { SPANISH_SECTION_INDEXED, isSpanishPath } from './lib/spanish-indexing'

const CANONICAL_HOST = 'bestpickzone.com'
const redirects: Record<string, string> = legacyRedirects
// Pages with no search impressions are kept for readers but left out of Google's index.
const noindex = new Set<string>(noindexPaths)
// Pages with little or no Google demand. Hidden from Google only; Bing and other engines can still list them.
const googleHidden = new Set<string>(googleHiddenPaths)
// Old movie and travel articles with no matching page today: answer 410 Gone rather than redirect to an unrelated page.
const gone = new Set<string>(gonePaths)

export function middleware(request: NextRequest) {
  const url = new URL(request.url)
  const path = url.pathname.replace(/\/+$/, '') || '/'
  const destination = redirects[path] || path
  const isWww = url.hostname === `www.${CANONICAL_HOST}`

  if (isWww || destination !== url.pathname) {
    url.pathname = destination
    if (isWww) {
      url.protocol = 'https:'
      url.host = CANONICAL_HOST
    }
    // Preserve query strings and send each alias straight to its final page.
    return NextResponse.redirect(url, isWww ? 301 : 308)
  }

  if (gone.has(path)) {
    return new NextResponse('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>This page has been removed | BestPickZone</title></head><body style="font-family:system-ui;max-width:40rem;margin:4rem auto;padding:0 1rem"><h1>This page has been removed</h1><p>BestPickZone no longer covers this topic. Our current guides cover books, coffee, home office and kitchen gear.</p><p><a href="/">Go to the home page</a> · <a href="/books">Book lists</a> · <a href="/coffee">Coffee</a> · <a href="/wfh">Home office</a></p></body></html>', { status: 410, headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex' } })
  }

  const response = NextResponse.next()
  if (noindex.has(path) || (!SPANISH_SECTION_INDEXED && isSpanishPath(path))) response.headers.set('X-Robots-Tag', 'noindex, follow')
  else if (googleHidden.has(path)) response.headers.set('X-Robots-Tag', 'googlebot: noindex, follow')
  return response
}

export const config = {
  matcher: '/:path*',
}
