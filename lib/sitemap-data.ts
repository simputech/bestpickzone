import { dealsUpdated, liveDealCategories } from '@/lib/daily-deals'
import legacyRedirects from './legacy-redirects.json'
import noindexPaths from './noindex-paths.json'
import frozenPages from './sitemap-frozen.json'
import { getSpanishSitemapEntries } from './spanish-site-data'
import { SPANISH_SECTION_INDEXED } from './spanish-indexing'
import { authorRankingGuides } from './author-ranking-guides'
import { categories } from './deals/recommend'
import { bountyArticles, bountyUpdatedDate, bountyVideoSlug } from './bounty-data'
import { buyingGuides, guideDate } from './buying-guide-data'
import { swaps, swapPath, CHEAPER_ALTERNATIVES_PATH } from './cheaper-alternatives'
import { articlesData, getBookPath } from '@/lib/books-data'
import { beautyComparisonArticles, coffeeComparisonArticles, wfhComparisonArticles } from '@/lib/comparison-html-articles'

export const baseUrl = 'https://bestpickzone.com'
export const contentRefreshDate = '2026-07-01'

function latestDate(first: string, second: string) {
  return first > second ? first : second
}

export type SitemapEntry = {
  url: string
  lastModified: string
  changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly'
  priority: number
}

export const techSlugs: { slug: string; date: string }[] = [
  { slug: 'kindle-models-history', date: '2026-12-17' },
  { slug: 'is-the-kindle-paperwhite-worth-it', date: '2026-12-16' },
  { slug: 'kindle-on-a-budget', date: '2026-12-15' },
  { slug: 'kindle-scribe-accessories', date: '2026-12-14' },
  { slug: 'valentines-day-gifts-for-kindle-readers', date: '2026-12-14' },
  { slug: 'which-kindle-to-buy', date: '2026-12-05' },
  { slug: 'best-noise-cancelling-headphones', date: '2026-12-05' },
  { slug: 'best-portable-power-banks', date: '2026-12-05' },
  { slug: 'best-digital-picture-frames', date: '2026-12-05' },
  { slug: 'best-bluetooth-speakers', date: '2026-12-05' },
  { slug: 'best-laptops-for-college-students', date: '2026-10-28' },
  { slug: 'airpods-pro-vs-sony-wf-1000xm5', date: '2026-10-28' },
  { slug: 'best-budget-monitors', date: '2026-10-28' },
  { slug: 'best-wireless-earbuds', date: '2026-12-22' },
  { slug: 'best-mechanical-keyboards', date: '2026-10-28' },
]

export const standaloneBookPages: SitemapEntry[] = [
  ...authorRankingGuides.map((guide) => ({ url: guide.canonical, lastModified: guide.published, changeFrequency: 'monthly' as const, priority: 0.85 })),
  { url: `${baseUrl}/books`, lastModified: '2026-12-20', changeFrequency: 'weekly', priority: 0.95 },
  { url: `${baseUrl}/books/authors`, lastModified: '2026-10-14', changeFrequency: 'weekly', priority: 0.9 },
  { url: `${baseUrl}/books/genre-fiction`, lastModified: contentRefreshDate, changeFrequency: 'weekly', priority: 0.9 },
  { url: `${baseUrl}/books/self-help`, lastModified: '2026-10-03', changeFrequency: 'weekly', priority: 0.9 },
  { url: `${baseUrl}/books/kids-and-ya`, lastModified: '2026-12-07', changeFrequency: 'weekly', priority: 0.9 },
  { url: `${baseUrl}/books/reader-picks`, lastModified: '2026-10-03', changeFrequency: 'weekly', priority: 0.9 },
  { url: `${baseUrl}/books/best-stephen-king-books`, lastModified: '2026-12-23', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/haruki-murakami-reading-order`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/books-like-it-ends-with-us`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/best-spy-thrillers-realistic`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/agatha-christie-hercule-poirot-in-order`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/best-brandon-sanderson-cosmere-order`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/books-like-verity-psychological-thrillers`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/best-cozy-mystery-series-to-read`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/best-sci-fi-doorstoppers-epic-space-opera`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/cormac-mccarthy-where-to-start`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/best-historical-fiction-books-2026`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/books-like-fourth-wing-fantasy-romance`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/best-cyberpunk-novels-all-time`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/lord-of-the-rings-vs-harry-potter`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/stephen-king-vs-dean-koontz`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/agatha-christie-vs-arthur-conan-doyle`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/hemingway-vs-fitzgerald`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/taylor-jenkins-reid-books-in-order`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/best-psychological-thrillers-with-mind-bending-twists`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/books-like-dune-hard-sci-fi`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/best-urban-fantasy-series-completed`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/fredrik-backman-books-ranked`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/best-short-classic-books-for-a-flight`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/top-fantasy-romance-novels`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/books/genre-fiction/best-historical-epics-2026`, lastModified: '2026-09-30', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/genre-fiction/best-historical-fiction-series-2026`, lastModified: '2026-09-30', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/genre-fiction/best-historical-fiction-books`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/genre-fiction/best-civil-war-soldier-memoirs`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/genre-fiction/best-wwii-novels-2026`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/self-help/best-james-clear-books`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/reader-picks/best-true-crime-books`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/kids-and-ya/best-2026-summer-reading-for-12-year-old-girls`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/kids-and-ya/best-2026-summer-reading-for-high-school-students`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/kids-and-ya/best-books-for-12-year-old-boys-summer-2026`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/genre-fiction/best-spy-thriller-books`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/genre-fiction/best-new-spy-thriller-books-2026`, lastModified: '2026-09-30', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/genre-fiction/best-world-war-ii-books`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/genre-fiction/best-cold-war-thriller-books`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/genre-fiction/best-military-fiction-books`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/genre-fiction/best-history-books-for-beginners`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/genre-fiction/devils-guard-review`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/genre-fiction/best-legal-thriller-books`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/authors/authors-like-colleen-hoover`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/authors/best-alex-michaelides-books`, lastModified: '2026-10-14', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/authors/best-lee-child-books`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/authors/best-patrick-radden-keefe-books`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/reader-picks/best-new-books-april-2026`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/reader-picks/best-new-books-june-2026`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/reader-picks/best-fall-reads-2026`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/reader-picks/best-books-like-da-vinci-code`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/reader-picks/best-action-adventure-books-for-men`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/reader-picks/best-books-for-people-who-dont-like-reading`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/self-help/best-self-help-books-2026`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/self-help/best-personal-finance-books-young-adults`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/self-help/best-book-to-learn-scrum`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/books/self-help/best-comptia-security-plus-books-2026`, lastModified: '2026-10-29', changeFrequency: 'monthly', priority: 0.85 },
]

export const mainPages: SitemapEntry[] = [
  // Daily deals: each category joins the sitemap on its launch day; lastmod follows the daily picks update.
  { url: `${baseUrl}/daily-deals`, lastModified: dealsUpdated, changeFrequency: 'daily', priority: 0.85 },
  ...liveDealCategories().map(c => ({ url: `${baseUrl}/daily-deals/${c.slug}`, lastModified: dealsUpdated, changeFrequency: 'daily' as const, priority: 0.85 })),
  ...["/deals", "/deal-agent", "/deal-alerts", ...categories.map(g => `/deals/${g.slug}`)].map(path => ({url: `${baseUrl}${path}`, lastModified: path === "/deal-alerts" ? "2026-10-06" : "2026-10-13", changeFrequency: "weekly" as const, priority: 0.85})),
  ...['', ...bountyArticles.map(a => a.slug), bountyVideoSlug].map(slug => ({url: `${baseUrl}/amazon-offers${slug ? '/' + slug : ''}`, lastModified: bountyUpdatedDate, changeFrequency: 'monthly' as const, priority: slug ? 0.8 : 0.9})),
  { url: `${baseUrl}/privacy`, lastModified: '2026-10-02', changeFrequency: 'yearly', priority: 0.3 },
  { url: `${baseUrl}/disclosure`, lastModified: '2026-10-02', changeFrequency: 'yearly', priority: 0.3 },
  { url: `${baseUrl}/home-kitchen/best-kitchenaid-attachments-worth-buying`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/home-kitchen/ooni-vs-gozney-best-outdoor-pizza-oven`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/home-kitchen/best-pet-travel-products`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/home-kitchen/best-air-fryer-accessories`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/home-kitchen/best-car-cleaning-products`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/home-kitchen/is-ge-opal-2-0-nugget-ice-maker-worth-it`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/home-kitchen/best-products-for-your-backyard`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/home-kitchen/best-products-for-your-dorm-room`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/home-kitchen/best-picnic-essentials`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  ...buyingGuides.filter(g => (g.silo === 'mahjong' || g.silo === 'home-kitchen')).map(g => ({ url: `${baseUrl}${g.path ?? `/${g.silo}/${g.slug}`}`, lastModified: g.date ?? guideDate, changeFrequency: 'monthly' as const, priority: 0.85 })),
  { url: `${baseUrl}/`, lastModified: '2026-12-22', changeFrequency: 'weekly', priority: 1.0 },
  { url: `${baseUrl}${CHEAPER_ALTERNATIVES_PATH}`, lastModified: swaps.reduce((d, s) => (s.updated > d ? s.updated : d), '2026-12-23'), changeFrequency: 'weekly', priority: 0.9 },
  ...swaps.map(s => ({ url: `${baseUrl}${swapPath(s.slug)}`, lastModified: s.updated, changeFrequency: 'monthly' as const, priority: 0.85 })),
  { url: `${baseUrl}/tech`, lastModified: '2026-12-13', changeFrequency: 'weekly', priority: 0.9 },
  { url: `${baseUrl}/tech/kindle-and-e-readers`, lastModified: '2026-12-13', changeFrequency: 'weekly', priority: 0.88 },
  { url: `${baseUrl}/about`, lastModified: '2026-12-13', changeFrequency: 'yearly', priority: 0.4 },
  { url: `${baseUrl}/most-read-on-bestpickzone-2026`, lastModified: '2026-12-14', changeFrequency: 'monthly', priority: 0.6 },
  { url: `${baseUrl}/how-we-pick`, lastModified: '2026-12-13', changeFrequency: 'yearly', priority: 0.4 },
  { url: `${baseUrl}/home-kitchen`, lastModified: '2026-12-22', changeFrequency: 'weekly', priority: 0.8 },
  { url: `${baseUrl}/finance-software`, lastModified: contentRefreshDate, changeFrequency: 'weekly', priority: 0.75 },
  { url: `${baseUrl}/health-fitness`, lastModified: contentRefreshDate, changeFrequency: 'weekly', priority: 0.75 },
  { url: `${baseUrl}/mahjong`, lastModified: '2026-10-02', changeFrequency: 'weekly', priority: 0.8 },
  { url: `${baseUrl}/mahjong/best-mahjong-sets-for-beginners`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/mahjong/best-american-mahjong-sets-on-amazon`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/mahjong/best-travel-mahjong-sets`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/mahjong/best-mahjong-cards`, lastModified: '2026-10-31', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/mahjong/best-mahjong-accessories`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/mahjong/how-to-choose-a-mahjong-set`, lastModified: '2026-10-31', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/mahjong/best-book-to-learn-mahjong`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/mahjong/mahjong-set-vs-mahjong-card`, lastModified: '2026-10-31', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/home-kitchen/best-dorm-room-essentials`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/home-kitchen/best-study-desk-essentials`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/home-kitchen/best-productivity-products-for-students`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/home-kitchen/best-tech-for-college-students`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/home-kitchen/best-back-to-school-gadgets`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/home-kitchen/best-dorm-organization-products`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.85 },
  { url: `${baseUrl}/home-kitchen/oxo-vs-chefn-corn-stripper`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/home-kitchen/oxo-vs-fullstar-avocado-slicer`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/home-kitchen/best-solar-powered-attic-fans`, lastModified: contentRefreshDate, changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/home-kitchen/best-kids-fort-for-girls-2026`, lastModified: contentRefreshDate, changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/home-kitchen/instant-pot-vs-ninja-foodi`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/home-kitchen/best-robot-vacuums`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/home-kitchen/best-coffee-makers-under-100`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/home-kitchen/best-air-fryers`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/home-kitchen/best-halloween-candy-deals-on-amazon`, lastModified: '2026-10-28', changeFrequency: 'weekly', priority: 0.85 },
  { url: `${baseUrl}/home-kitchen/best-fall-clothes-for-couples`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/home-kitchen/best-vintage-countertop-milkshake-machines-ebay`, lastModified: '2026-10-31', changeFrequency: 'monthly', priority: 0.8 },
  ...techSlugs.map(({ slug, date }) => ({
    url: `${baseUrl}/tech/${slug}`,
    lastModified: date,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  })),
]

export const beautyPages: SitemapEntry[] = [
  { url: `${baseUrl}/beauty/dyson-airwrap-vs-shark-flexstyle-for-fine-flat-hair`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/beauty/best-led-mask-for-melasma-and-hyperpigmentation`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/beauty/is-omnilux-contour-worth-it`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/beauty/nuface-trinity-plus-vs-foreo-bear-2-vs-myolift-qt`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/beauty`, lastModified: contentRefreshDate, changeFrequency: 'weekly', priority: 0.92 },
  { url: `${baseUrl}/beauty/vitamin-c-vs-niacinamide`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/beauty/retinol-vs-bakuchiol-for-sensitive-skin`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/beauty/salicylic-acid-vs-benzoyl-peroxide`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/beauty/laneige-lip-sleeping-mask-vs-rhode-peptide`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/beauty/dr-dennis-gross-vs-omnilux-contour`, lastModified: '2026-10-16', changeFrequency: 'monthly', priority: 0.88 },
  ...beautyComparisonArticles.map((article) => ({
    url: `${baseUrl}/beauty/${article.slug}`,
    lastModified: article.modifiedDate ?? contentRefreshDate,
    changeFrequency: 'monthly' as const,
    priority: 0.88,
  })),
]

export const coffeePages: SitemapEntry[] = [
  { url: `${baseUrl}/coffee/best-used-breville-espresso-machines-ebay`, lastModified: '2026-10-31', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/coffee/complete-small-kitchen-home-coffee-bar-setup`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/coffee/best-gaggia-classic-pro-upgrades`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/coffee/what-to-buy-with-your-breville-bambino-plus`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.8 },
  ...buyingGuides.filter(g => g.silo === 'coffee').map(g => ({ url: `${baseUrl}${g.path ?? `/${g.silo}/${g.slug}`}`, lastModified: g.date ?? guideDate, changeFrequency: 'monthly' as const, priority: 0.85 })),
  { url: `${baseUrl}/coffee`, lastModified: '2026-12-13', changeFrequency: 'weekly', priority: 0.92 },
  { url: `${baseUrl}/coffee/home-espresso-setup`, lastModified: '2026-12-13', changeFrequency: 'weekly', priority: 0.9 },
  { url: `${baseUrl}/coffee/best-vintage-coffee-grinders-ebay`, lastModified: '2026-10-31', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/coffee/breville-bambino-plus-vs-gaggia-classic-pro`, lastModified: '2026-10-16', changeFrequency: 'monthly', priority: 0.88 },
  ...coffeeComparisonArticles.map((article) => ({
    url: `${baseUrl}/coffee/${article.slug}`,
    lastModified: article.modifiedDate ?? (article.slug === 'baratza-encore-esp-vs-fellow-opus-2' ? '2026-09-19' : contentRefreshDate),
    changeFrequency: 'monthly' as const,
    priority: 0.88,
  })),
]

export const wfhPages: SitemapEntry[] = [
  { url: `${baseUrl}/wfh/best-ergonomic-chairs-for-sciatica-and-lower-back-pain`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/wfh/standing-desk-setup-for-dual-monitor-ultrawide-workflow`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.8 },
  { url: `${baseUrl}/wfh/ultimate-kitchen-table-home-office-setup`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.8 },
  ...buyingGuides.filter(g => g.silo === 'wfh').map(g => ({ url: `${baseUrl}${g.path ?? `/${g.silo}/${g.slug}`}`, lastModified: g.date ?? guideDate, changeFrequency: 'monthly' as const, priority: 0.85 })),
  { url: `${baseUrl}/wfh`, lastModified: '2026-12-22', changeFrequency: 'weekly', priority: 0.92 },
  { url: `${baseUrl}/wfh/desk-setup-guide`, lastModified: '2026-12-13', changeFrequency: 'weekly', priority: 0.9 },
  { url: `${baseUrl}/wfh/best-products-for-your-home-office`, lastModified: '2026-10-28', changeFrequency: 'monthly', priority: 0.9 },
  { url: `${baseUrl}/wfh/best-used-herman-miller-aeron-chairs-ebay`, lastModified: '2026-12-23', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/wfh/best-portable-monitors-under-100-ebay`, lastModified: '2026-12-23', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/wfh/secretlab-titan-evo-vs-ergotune-supreme`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/wfh/autonomous-ergochair-pro-vs-hinomi-h1-pro`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/wfh/purple-royal-seat-cushion-vs-cushion-lab`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/wfh/fully-jarvis-vs-uplift-v2-standing-desk`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.88 },
  { url: `${baseUrl}/wfh/ergotron-lx-vs-amazon-basics-monitor-arm`, lastModified: '2026-10-18', changeFrequency: 'monthly', priority: 0.88 },
  ...wfhComparisonArticles.filter(article => !buyingGuides.some(g => g.silo === 'wfh' && g.slug === article.slug)).map((article) => ({
    url: `${baseUrl}/wfh/${article.slug}`,
    lastModified: article.modifiedDate ?? contentRefreshDate,
    changeFrequency: 'monthly' as const,
    priority: 0.88,
  })),
]

export const booksPages: SitemapEntry[] = [
  ...buyingGuides.filter(g => g.silo === 'books').map(g => ({ url: `${baseUrl}${g.path ?? `/${g.silo}/${g.slug}`}`, lastModified: g.date ?? guideDate, changeFrequency: 'monthly' as const, priority: 0.85 })),
  ...standaloneBookPages,
  { url: `${baseUrl}/books/best-mark-manson-books`, lastModified: '2026-09-30', changeFrequency: 'monthly', priority: 0.85 },
  ...articlesData.map((article) => ({
    url: `${baseUrl}${getBookPath(article.slug)}`,
    lastModified: latestDate(article.publishedDate, contentRefreshDate),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  })),
]

// Owner's decision (Dec 30, 2026): the sitemap does not change while these pages are rewritten.
// "dates" keeps each page's sitemap date as it was; "omit" keeps out pages that were not listed.
const frozenDates: Record<string, string | null> = frozenPages.dates
const omitted = new Set<string>(frozenPages.omit)

function freezeEntries(entries: SitemapEntry[]): SitemapEntry[] {
  return entries.filter(entry => !omitted.has(new URL(entry.url).pathname)).map(entry => {
    const path = new URL(entry.url).pathname
    return path in frozenDates ? { ...entry, lastModified: frozenDates[path] ?? contentRefreshDate } : entry
  })
}

// The index dates stay as they were too, unless a page outside the frozen list changes later.
const frozenIndexDates: Record<string, string> = frozenPages.index
function indexDate(entries: SitemapEntry[]) {
  const key = entries === mainPages ? 'main' : entries === booksPages ? 'books' : entries === beautyPages ? 'beauty' : entries === coffeePages ? 'coffee' : 'wfh'
  return entries.filter(entry => !(new URL(entry.url).pathname in frozenDates) && !omitted.has(new URL(entry.url).pathname)).reduce((latest, entry) => latestDate(latest, entry.lastModified), frozenIndexDates[key])
}

export function buildSitemapXml(allEntries: SitemapEntry[]) {
  const entries = freezeEntries(allEntries)
  const canonicalEntries = new Map<string, SitemapEntry>()
  for (const entry of entries) {
    const url = new URL(entry.url)
    // Redirected URLs never belong in a sitemap.
    if (url.pathname in legacyRedirects || noindexPaths.includes(url.pathname)) continue
    if (url.origin !== baseUrl || url.search || url.hash) {
      throw new Error(`Invalid sitemap URL: ${entry.url}`)
    }
    const existing = canonicalEntries.get(entry.url)
    if (!existing || entry.lastModified > existing.lastModified) canonicalEntries.set(entry.url, entry)
  }
  const items = [...canonicalEntries.values()]
    .map(
      // The historical sitewide fallback is not evidence of a page-level edit.
      // Omit optional lastmod when only that fallback is known; retain dated records.
      (entry) => `<url><loc>${entry.url}</loc>${entry.lastModified === contentRefreshDate ? '' : `<lastmod>${entry.lastModified}</lastmod>`}<changefreq>${entry.changeFrequency}</changefreq><priority>${entry.priority.toFixed(1)}</priority></url>`
    )
    .join('')

  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${items}</urlset>`
}

export function buildSitemapIndexXml() {
  const sitemaps = [
    { url: `${baseUrl}/sitemap-main.xml`, lastModified: indexDate(mainPages) },
    { url: `${baseUrl}/sitemap-books.xml`, lastModified: indexDate(booksPages) },
    { url: `${baseUrl}/sitemap-beauty.xml`, lastModified: indexDate(beautyPages) },
    { url: `${baseUrl}/sitemap-coffee.xml`, lastModified: indexDate(coffeePages) },
    { url: `${baseUrl}/sitemap-wfh.xml`, lastModified: indexDate(wfhPages) },
    ...(SPANISH_SECTION_INDEXED ? [{ url: `${baseUrl}/sitemap-es.xml`, lastModified: getSpanishSitemapEntries().reduce((latest, entry) => latestDate(latest, entry.lastModified), contentRefreshDate) }] : []),
  ]
    .map(
      (sitemap) =>
        `<sitemap><loc>${sitemap.url}</loc>${sitemap.lastModified === contentRefreshDate ? '' : `<lastmod>${sitemap.lastModified}</lastmod>`}</sitemap>`
    )
    .join('')

  return `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemaps}</sitemapindex>`
}
