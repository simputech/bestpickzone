import { withSeo } from '@/lib/seo-metadata'
import type { Metadata } from 'next'
import Link from 'next/link'
import { withArticleMetadataDefaults } from '@/lib/article-metadata'
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd'
import ItemListJsonLd from '@/components/seo/ItemListJsonLd'

export const metadata: Metadata = withSeo(withArticleMetadataDefaults({
  title: 'Best Tech & Electronics Reviews 2026',
  description:
    'Expert reviews and comparisons of the best laptops, headphones, keyboards, monitors, and more. Every pick backed by editorial research with Amazon and Best Buy links.',
  openGraph: {
    title: 'Best Tech & Electronics Reviews 2026',
    description:
      'Expert reviews and comparisons of the best laptops, headphones, keyboards, monitors, and more.',
    url: 'https://bestpickzone.com/tech',
    siteName: 'BestPickZone',
    type: 'website',
  },
  alternates: {
    canonical: 'https://bestpickzone.com/tech',
  },
}, {
  publishedTime: '2026-01-01T00:00:00Z',
  category: 'tech', metadataType: 'website' }), "/tech")

const articles = [
  {
    slug: 'kindle-and-e-readers',
    title: 'Kindle and E-Reader Guide: Device, Membership and What to Read',
    description:
      'Choose a Kindle by how you read, decide whether Kindle Unlimited or Audible fits your habit, and find books to load on it.',
    badge: 'Topic Hub',
    badgeColor: 'bg-violet-100 text-violet-800',
  },
  {
    slug: 'which-kindle-to-buy',
    title: "Which Kindle Should You Buy? Every 2026 Model Compared",
    description:
      "Compare the 2026 Kindle, Paperwhite, Signature Edition, Colorsoft and Kindle Scribe by screen, waterproofing, storage and battery to pick the right one.",
    badge: 'Gift Guide',
    badgeColor: 'bg-amber-100 text-amber-800',
  },
  {
    slug: 'best-noise-cancelling-headphones',
    title: "Best Noise-Cancelling Headphones (2026): Sony, Bose, Apple",
    description:
      "Sony WH-1000XM6, Bose QuietComfort Ultra (2nd Gen), AirPods Max 2 and Soundcore Space One compared by battery, codecs, weight and travel features.",
    badge: 'Best Roundup',
    badgeColor: 'bg-amber-100 text-amber-800',
  },
  {
    slug: 'best-portable-power-banks',
    title: "Best Portable Power Banks for Phones (2026 Gift Guide)",
    description:
      "Anker, Belkin and UGREEN power banks compared by capacity, Qi2 magnetic charging, ports and size, plus FAA carry-on rules for flying with one.",
    badge: 'Stocking Stuffer',
    badgeColor: 'bg-amber-100 text-amber-800',
  },
  {
    slug: 'best-digital-picture-frames',
    title: "Best Digital Picture Frames for Grandparents (2026)",
    description:
      "Aura Carver, Skylight Frame 2, Aura Walden, Nixplay and Pix-Star compared for grandparents: giver setup, subscription terms from each maker, and screen size.",
    badge: 'Gift Guide',
    badgeColor: 'bg-amber-100 text-amber-800',
  },
  {
    slug: 'best-bluetooth-speakers',
    title: "Best Bluetooth Speakers (2026): JBL, Ultimate Ears, Sonos",
    description:
      "JBL Flip 7, JBL Charge 6, UE Wonderboom 4 and Sonos Roam 2 compared by battery life, IP rating, drop protection and Wi-Fi features to find the right speaker.",
    badge: 'Best Roundup',
    badgeColor: 'bg-amber-100 text-amber-800',
  },
  {
    slug: 'best-wireless-earbuds',
    title: 'Best Wireless Earbuds in 2026',
    description:
      'From Sony to Apple to Jabra — we compare published specifications and practical tradeoffs to help narrow your earbud shortlist.',
    badge: 'Best Roundup',
    badgeColor: 'bg-blue-100 text-blue-700',
  },
  {
    slug: 'best-laptops-for-college-students',
    title: 'Best Laptops for College Students in 2026',
    description:
      'Long battery life, light weight, and enough power for coursework. Our top picks for every budget, from basic Chromebooks to premium MacBooks.',
    badge: 'Best For Students',
    badgeColor: 'bg-green-100 text-green-700',
  },
  {
    slug: 'best-mechanical-keyboards',
    title: 'Best Mechanical Keyboards in 2026',
    description:
      'Whether you type all day or game all night, the right mechanical keyboard makes a real difference. Here are the best boards at every price.',
    badge: 'Best Roundup',
    badgeColor: 'bg-blue-100 text-blue-700',
  },
  {
    slug: 'airpods-pro-vs-sony-wf-1000xm5',
    title: 'AirPods Pro 2 vs Sony WF-1000XM5: Which Is Worth It?',
    description:
      'Two of the best noise-canceling earbuds go head-to-head. We break down ANC, sound quality, comfort, battery, and value to crown a winner.',
    badge: 'Head-to-Head',
    badgeColor: 'bg-purple-100 text-purple-700',
  },
  {
    slug: 'best-budget-monitors',
    title: 'Best Budget Monitors Under $300 in 2026',
    description:
      "Great monitors don't have to cost a fortune. Our picks deliver sharp 1080p and 1440p displays, fast refresh rates, and solid build quality for a budget-conscious shortlist. Check current prices against your $300 budget.",
    badge: 'Best Roundup',
    badgeColor: 'bg-blue-100 text-blue-700',
  },
]

export default function TechPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <BreadcrumbJsonLd trail={[{name: "Home", path: "/"}, {name: "Tech"}]} />
      <ItemListJsonLd
        name="Tech Reviews & Comparisons"
        items={articles.map((article) => ({ name: article.title, path: `/tech/${article.slug}` }))}
      />
      <nav className="text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-800 font-medium">Tech &amp; Electronics</span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Tech &amp; Electronics Reviews
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl">
          Every review on this page is backed by editorial research. We compare specs, read
          hundreds of user reviews, and price-check across Amazon and Best Buy so you can
          buy with confidence.
        </p>
      </div>

      {/* Article Grid */}
      <div className="grid gap-6 sm:grid-cols-2">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/tech/${article.slug}`}
            className="group block bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-200"
          >
            <span
              className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-3 ${article.badgeColor}`}
            >
              {article.badge}
            </span>
            <h2 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 mb-2 leading-snug">
              {article.title}
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">{article.description}</p>
            <span className="mt-4 inline-block text-sm font-medium text-blue-600 group-hover:underline">
              Read the full guide →
            </span>
          </Link>
        ))}
      </div>

      {/* Category description for SEO */}
      <section className="mt-14 prose prose-gray max-w-none">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          How We Review Tech &amp; Electronics
        </h2>
        <p className="text-gray-600">
          Every article on BestPickZone follows a rigorous research process. We start with
          keyword research to identify what buyers are actually searching for, then gather
          data from Amazon, Best Buy, manufacturer spec sheets, and published user reviews.
          Each product recommendation includes an affiliate disclosure, real pros and cons,
          and a verdict tailored to specific types of buyers — not one-size-fits-all advice.
        </p>
        <p className="text-gray-600 mt-3">
          We earn a small commission if you buy through our links at no extra cost to you.
          Our recommendations are never influenced by affiliate fees — we call out the best
          products regardless of commission rates.
        </p>
      </section>
    </main>
  )
}
