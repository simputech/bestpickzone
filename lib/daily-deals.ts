// Daily Deals: one evergreen, indexable page per weekly-buy category.
// The page URL, title, intro, tips and FAQs stay put so the page can rank for the
// category search ("amazon grocery deals today") whatever products rotate through.
// Only the "Today's picks" block changes each morning, from content/daily-deals/picks.json.
// Amazon rules: no prices or percent-off figures unless they come from Amazon's own data,
// and picks tied to a limited-time promotion must come off when it ends (picks expire daily).
import picksFile from '@/content/daily-deals/picks.json'

export const AMAZON_TAG = 'althcu-20'

export type DealShortcut = { label: string; query: string; note: string }
export type DealPick = {
  name: string
  asin?: string
  query?: string
  reason: string
  foundOn: string // YYYY-MM-DD the deal was checked
  expires: string // YYYY-MM-DD after which the pick is hidden
}
export type DealCategory = {
  slug: string
  launch: string // YYYY-MM-DD the page goes live and joins the sitemap
  name: string
  seoTitle: string
  h1: string
  description: string
  intro: string[]
  shortcuts: DealShortcut[]
  tips: { title: string; body: string }[]
  faqs: { question: string; answer: string }[]
  related: { href: string; label: string }[]
}

export const dealCategories: DealCategory[] = [
  {
    slug: 'amazon-grocery-deals',
    launch: '2026-12-20',
    name: 'Grocery and pantry',
    seoTitle: 'Amazon Grocery Deals Today: Pantry, Snacks and Subscribe & Save',
    h1: 'Amazon grocery deals today',
    description:
      'Today’s best Amazon grocery deals on pantry staples, snacks, coffee, drinks and household basics, checked every morning, plus how to stack coupons with Subscribe & Save.',
    intro: [
      'Groceries are the purchase most families make every single week, which is exactly why small savings add up. This page collects the Amazon grocery deals worth acting on today: pantry staples, snacks, breakfast, drinks and the household basics that ride along in the same order.',
      'We check deals every morning and take them down when they end, so what you see here is meant for today. Prices on Amazon move during the day, so every button opens the item on Amazon, where you can see the current price, any coupon and the delivery date before you buy.',
    ],
    shortcuts: [
      { label: 'Pantry staples deals', query: 'pantry staples deals', note: 'Rice, pasta, canned goods, oils and baking basics.' },
      { label: 'Snack deals', query: 'snack variety pack deals', note: 'Chips, bars, crackers and lunchbox packs.' },
      { label: 'Breakfast and cereal deals', query: 'breakfast cereal oatmeal deals', note: 'Cereal, oatmeal, granola and pancake mix.' },
      { label: 'Coffee and tea deals', query: 'coffee pods ground coffee deals', note: 'K-Cups, ground coffee, whole beans and tea.' },
      { label: 'Drinks and sparkling water deals', query: 'sparkling water drinks deals', note: 'Sparkling water, juice boxes and sports drinks.' },
      { label: 'Amazon Grocery brand', query: 'Amazon Grocery brand', note: 'Amazon’s own low-price grocery line.' },
    ],
    tips: [
      { title: 'Compare the unit price, not the box price', body: 'Amazon lists a price per ounce or per count under most grocery prices. A “deal” on a smaller box can cost more per ounce than the regular price of the big one, so the unit price is the fairest test.' },
      { title: 'Stack the coupon with Subscribe & Save', body: 'Many grocery items show a clip-on coupon and a Subscribe & Save discount. Both can apply to the same order, and Amazon gives a bigger Subscribe & Save discount when several subscriptions arrive in the same delivery. You can skip or cancel a subscription delivery at any time.' },
      { title: 'Buy shelf-stable items in bulk', body: 'Pantry items like rice, pasta, canned goods and coffee keep for months, so they are the safest place to buy the larger pack when it is on sale. Skip bulk buys on anything that goes stale quickly.' },
      { title: 'Watch the minimum and the delivery date', body: 'Some grocery deals only ship free above an order minimum or with Prime, and add-on items can need a larger basket. Check the delivery date too if you need it for this week’s meals.' },
    ],
    faqs: [
      { question: 'How often are the Amazon grocery deals on this page updated?', answer: 'Every morning, Eastern time. Picks that have ended come off the page, and new ones go up when we find them. The date at the top of the page shows the last update.' },
      { question: 'Why don’t you show prices?', answer: 'Amazon prices and coupons change during the day, and Amazon only lets sites show prices that come straight from its own live data. Each button opens the item on Amazon so you see the current price, coupon and delivery date before you buy.' },
      { question: 'How do I know a grocery deal is actually good?', answer: 'Look at the price per ounce or per count that Amazon shows under the price, and compare it with the regular size you usually buy. A real deal beats your normal unit price, not just the item’s own list price.' },
      { question: 'Can I use a coupon and Subscribe & Save together?', answer: 'Often, yes. When an item shows both a clip-on coupon and a Subscribe & Save price, both can apply. Check the final price in your cart before you place the order.' },
      { question: 'Does BestPickZone earn money from these links?', answer: 'Yes. As an Amazon Associate, BestPickZone earns from qualifying purchases. It does not change the price you pay.' },
    ],
    related: [
      { href: '/coffee/best-coffee-beans-for-espresso', label: 'Best coffee beans for espresso' },
      { href: '/home-kitchen/best-air-fryer-accessories', label: 'Best air fryer accessories' },
    ],
  },
  {
    slug: 'baby-supply-deals',
    launch: '2026-12-20',
    name: 'Diapers and baby supplies',
    seoTitle: 'Diaper and Baby Supply Deals on Amazon Today: Wipes, Formula and More',
    h1: 'Diaper and baby supply deals today',
    description:
      'Today’s best Amazon deals on diapers, wipes, formula, baby food pouches and everyday baby supplies, checked every morning, with tips to find the lowest price per diaper.',
    intro: [
      'Diapers, wipes and formula are the things parents buy over and over, often every week. This page gathers today’s Amazon deals on those everyday baby supplies, from the big brands to Amazon’s own lower-priced lines.',
      'We check deals every morning and remove them once they end. Baby prices change often, and the same box can be priced differently by size, so every button opens the item on Amazon, where you can pick your size and see today’s price, coupon and delivery date.',
    ],
    shortcuts: [
      { label: 'Diaper deals', query: 'diapers deals', note: 'Pampers, Huggies, Luvs, Mama Bear and more, every size.' },
      { label: 'Baby wipes deals', query: 'baby wipes deals', note: 'Sensitive, water-based and bulk wipe packs.' },
      { label: 'Baby formula deals', query: 'baby formula deals', note: 'Powder and ready-to-feed formula.' },
      { label: 'Baby food pouch deals', query: 'baby food pouches deals', note: 'Fruit and veggie pouches and toddler snacks.' },
      { label: 'Overnight diaper deals', query: 'overnight diapers deals', note: 'Extra-absorbent diapers for nights.' },
      { label: 'Training pants deals', query: 'training pants potty training deals', note: 'Pull-ups and training pants for potty training.' },
    ],
    tips: [
      { title: 'Compare the price per diaper', body: 'Amazon shows a price per count under most diaper listings. Compare that number across brands and box sizes, since the largest box is usually, but not always, the cheapest per diaper.' },
      { title: 'Don’t stock up too far ahead on sizes', body: 'Babies move up a diaper size quickly in the first year. Buy big boxes of the size your baby is in now, and only a small box of the next size, so you are not stuck with diapers that no longer fit.' },
      { title: 'Use Subscribe & Save for the things you always need', body: 'Diapers, wipes and formula are good fits for Subscribe & Save. You can change the size, skip a month or cancel at any time, and the discount grows when several subscriptions arrive together.' },
      { title: 'Check formula details before switching', body: 'A formula deal is only a deal if it is the formula your baby uses. Match the exact product, stage and size, and talk to your pediatrician before switching formulas.' },
    ],
    faqs: [
      { question: 'How often are the baby supply deals on this page updated?', answer: 'Every morning, Eastern time. Expired picks come off the page and new ones go up when we find them. The date at the top of the page shows the last update.' },
      { question: 'Why don’t you list prices for diapers?', answer: 'Diaper prices change by size, pack and time of day, and Amazon only lets sites show prices taken straight from its live data. Each button opens Amazon so you can choose your size and see today’s price.' },
      { question: 'What is the best way to save on diapers on Amazon?', answer: 'Compare the price per diaper, clip any coupon on the listing, and use Subscribe & Save for the size your baby is in now. Store brands such as Amazon’s Mama Bear line are often cheaper per diaper than the big brands.' },
      { question: 'Is it safe to switch to a cheaper baby formula on sale?', answer: 'Ask your pediatrician before switching formulas. When you do buy on sale, check that the brand, type and stage exactly match what your baby already drinks.' },
      { question: 'Does BestPickZone earn money from these links?', answer: 'Yes. As an Amazon Associate, BestPickZone earns from qualifying purchases. It does not change the price you pay.' },
    ],
    related: [
      { href: '/books/best-bedtime-books-for-toddlers', label: 'Best bedtime books for toddlers' },
      { href: '/books/best-picture-books-for-toddlers', label: 'Best picture books for toddlers' },
    ],
  },
]

type PicksFile = { updated: string; picks: Record<string, DealPick[]> }
const file = picksFile as PicksFile

export const dealsUpdated = file.updated

function todayEt(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(now)
}

export function liveDealCategories(now = new Date()) {
  const today = todayEt(now)
  return dealCategories.filter((c) => c.launch <= today)
}

export function getDealCategory(slug: string) {
  return dealCategories.find((c) => c.slug === slug)
}

export function activePicks(slug: string, now = new Date()) {
  const today = todayEt(now)
  return (file.picks[slug] ?? []).filter((p) => p.expires >= today && p.foundOn <= today)
}

export function amazonSearchUrl(query: string) {
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${AMAZON_TAG}`
}

export function pickUrl(p: DealPick) {
  if (p.asin && /^[A-Z0-9]{10}$/.test(p.asin)) return `https://www.amazon.com/dp/${p.asin}?tag=${AMAZON_TAG}`
  return amazonSearchUrl(p.query || p.name)
}

export function formatDealDate(d: string) {
  const [y, m, day] = d.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, day)).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}
