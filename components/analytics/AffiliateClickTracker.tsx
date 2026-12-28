'use client'

import { useEffect } from 'react'
import { track } from '@vercel/analytics'
import { trackEvent } from '@/components/analytics/GoogleAnalyticsEvents'
import { readAnalyticsConsent } from '@/lib/visitor-analytics'

// BestPickZone's own Amazon tracking ID. No other site may use it, so Amazon's report for it is this site's alone.
const AMAZON_TAG = 'bpzmaq-20'

type AffiliatePlatform = 'amazon' | 'ebay' | null

function getAffiliatePlatform(href: string): AffiliatePlatform {
  try {
    const url = new URL(href)
    const host = url.hostname.toLowerCase()

    // Recognize the site, disclosed partner placements, and the branded storefront.
    if (
      (host === 'amazon.com' || host.endsWith('.amazon.com')) &&
      (url.searchParams.get('tag') === AMAZON_TAG || url.pathname === '/shop/althcu')
    ) {
      return 'amazon'
    }

    if ((host === 'ebay.com' || host.endsWith('.ebay.com')) && url.searchParams.get('campid') === '5339164184') {
      return 'ebay'
    }
  } catch {
    return null
  }

  return null
}

function getAffiliateTrackingId(href: string) {
  try {
    const url = new URL(href)
    return url.searchParams.get('customid') || undefined
  } catch {
    return undefined
  }
}

function getAmazonItemId(href: string) {
  try {
    const url = new URL(href)
    const asin = /\/(?:dp|gp\/product|gp\/aw\/d|exec\/obidos\/ASIN)\/([A-Z0-9]{10})(?:[/?]|$)/i.exec(url.pathname)?.[1]
    if (asin) return asin.toUpperCase()
    // Search links carry no ASIN; keep an ISBN when the search is for one.
    const query = (url.searchParams.get('field-isbn') || url.searchParams.get('k') || '').replace(/[\s-]/g, '')
    return /^(?:\d{9}[\dX]|\d{13})$/i.test(query) ? query.toUpperCase() : ''
  } catch {
    return ''
  }
}

let subscribers = 0
let removeListeners: (() => void) | undefined

export function subscribeToAffiliateClicks() {
  subscribers += 1
  if (subscribers === 1) {
    const handleClick = (event: MouseEvent) => {
      // Primary/keyboard activation and middle-click are separate native events.
      if ((event.type === 'click' && event.button !== 0) || (event.type === 'auxclick' && event.button !== 1)) return
      const target = event.target

      if (!(target instanceof Element)) {
        return
      }

      const link = target.closest('a[href]')

      if (!(link instanceof HTMLAnchorElement)) {
        return
      }

      const affiliatePlatform = getAffiliatePlatform(link.href)

      if (!affiliatePlatform) {
        return
      }

      const payload = {
        event_category: 'affiliate',
        affiliate_network: affiliatePlatform,
        affiliate_platform: affiliatePlatform,
        destination_domain: new URL(link.href).hostname,
        affiliate_tracking_id: link.dataset.affiliatePlacement || getAffiliateTrackingId(link.href),
        event_label: link.href,
        link_url: link.href,
        link_text: link.textContent?.trim() || `${affiliatePlatform} link`,
        page_path: window.location.pathname,
        page_location: window.location.href,
        article_slug: window.location.pathname.split('/').filter(Boolean).pop(),
        product_name: link.dataset.productName || new URL(link.href).searchParams.get('k') || link.textContent?.trim(),
        product_category: link.dataset.productCategory || window.location.pathname.split('/').filter(Boolean)[0],
        transport_type: 'beacon',
      }

      trackEvent('affiliate_click', payload)

      // Mirror the click to Vercel Web Analytics (cookieless) so clicks per page
      // show next to page views, with the clicked item and the page it was on.
      if (readAnalyticsConsent() !== 'denied') {
        try {
          track('affiliate_click', {
            section: String(payload.product_category || 'home').slice(0, 60),
            network: affiliatePlatform,
            tag: affiliatePlatform === 'amazon' ? new URL(link.href).searchParams.get('tag') || '' : '',
            product: String(payload.product_name || '').slice(0, 200),
            asin: affiliatePlatform === 'amazon' ? getAmazonItemId(link.href) : '',
            page: window.location.pathname.slice(0, 200),
          })
        } catch {
          // Analytics must never block the outbound click.
        }
      }
    }

    document.addEventListener('click', handleClick, true)
    document.addEventListener('auxclick', handleClick, true)

    removeListeners = () => {
      document.removeEventListener('click', handleClick, true)
      document.removeEventListener('auxclick', handleClick, true)
    }
  }
  let released = false
  return () => {
    if (released) return
    released = true
    subscribers -= 1
    if (!subscribers) { removeListeners?.(); removeListeners = undefined }
  }
}

export default function AffiliateClickTracker() {
  useEffect(subscribeToAffiliateClicks, [])

  return null
}
