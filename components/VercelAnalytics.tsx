'use client'

import { Analytics, type BeforeSendEvent } from '@vercel/analytics/next'
import { readAnalyticsConsent } from '@/lib/visitor-analytics'
// Vercel Web Analytics is cookieless. Page views are counted on public pages only,
// and query strings and hashes are dropped so no checkout or sign-in details are sent.
const PRIVATE_PATHS = ['/api', '/auth', '/account', '/dashboard', '/login', '/signup', '/thanks', '/checkout', '/forgot-password', '/reset-password', '/admin']

function isPrivate(pathname: string) {
  return PRIVATE_PATHS.some((p) => pathname === p || pathname.startsWith(p + '/'))
}

// Cookieless, so it counts every visitor except those who declined analytics in the banner.
// Google Analytics still waits for the banner.
function analyticsAllowed() {
  return readAnalyticsConsent() !== 'denied'
}

function beforeSend(event: BeforeSendEvent): BeforeSendEvent | null {
  let url: URL
  try {
    url = new URL(event.url)
  } catch {
    return null
  }
  if (isPrivate(url.pathname) || !analyticsAllowed()) return null
  return { ...event, url: url.origin + url.pathname }
}

export default function VercelAnalytics() {
  return <Analytics beforeSend={beforeSend} />
}
