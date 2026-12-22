import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import RelatedDealGuides from '@/components/deals/RelatedDealGuides'
import CategorySiblingLinks from '@/components/seo/CategorySiblingLinks'
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics'
import AffiliateClickTracker from '@/components/analytics/AffiliateClickTracker'
import VercelAnalytics from '@/components/VercelAnalytics'

export const metadata: Metadata = {
  title: {
    default: 'BestPickZone — Buyer Guides, Product Comparisons & Book Recommendations',
    // Page SEO titles omit the brand; this template adds it exactly once.
    template: '%s | BestPickZone',
  },
  description:
    'BestPickZone publishes buyer-first product comparisons and expert book recommendations — coffee gear, beauty tech, WFH setups, home & kitchen, and curated reading guides.',
  metadataBase: new URL('https://bestpickzone.com'),
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png', sizes: '180x180' },
    ],
    apple: [
      { url: '/apple-icon.png', type: 'image/png', sizes: '180x180' },
    ],
    shortcut: ['/icon.png'],
  },
  openGraph: {
    type: 'website',
    siteName: 'BestPickZone',
    url: 'https://bestpickzone.com',
    images: [
      {
        url: 'https://bestpickzone.com/og-default.png',
        width: 1200,
        height: 630,
        alt: 'BestPickZone',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BestPickZone — Buyer Guides, Product Comparisons & Book Recommendations',
    description:
      'BestPickZone publishes buyer-first product comparisons and expert book recommendations across coffee, beauty, WFH, home & kitchen, and books.',
    images: ['https://bestpickzone.com/og-default.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'BestPickZone',
  url: 'https://bestpickzone.com',
  logo: 'https://bestpickzone.com/icon.png',
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'BestPickZone',
  url: 'https://bestpickzone.com',
  publisher: {
    '@type': 'Organization',
    name: 'BestPickZone',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="alternate" type="application/rss+xml" title="BestPickZone: new and updated guides" href="https://bestpickzone.com/feed.xml" />
      </head>
      <body className="bg-white text-gray-900 flex flex-col min-h-screen">
        <AffiliateClickTracker />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Header />
        <aside aria-label="Affiliate disclosure" className="border-b border-gray-200 bg-gray-50 px-4 py-3 text-center text-sm text-gray-700">
          As an Amazon Associate I earn from qualifying purchases. Links may earn us a commission at no extra cost to you.{' '}
          <a href="/disclosure" className="underline">How we earn</a>
        </aside>
        <div className="flex-1">{children}</div>
        <RelatedDealGuides />
        <CategorySiblingLinks />
        <Footer />
        <GoogleAnalytics production={process.env.NODE_ENV === 'production' && process.env.VERCEL_ENV === 'production'} />
        <VercelAnalytics />
      </body>
    </html>
  )
}
