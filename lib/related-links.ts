import 'server-only'
import fs from 'node:fs'
import nodePath from 'node:path'
import titles from './article-link-titles.json'
import noindexPaths from './noindex-paths.json'
import legacyRedirects from './legacy-redirects.json'
import { coffeePages, wfhPages, techSlugs } from './sitemap-data'
import { buyingGuides } from './buying-guide-data'
import { coffeeComparisonArticles, wfhComparisonArticles } from './comparison-html-articles'

export type RelatedSection = 'coffee' | 'wfh' | 'tech' | 'books'
export type RelatedLink = { href: string; title: string }

const sectionHubs: Record<RelatedSection, RelatedLink> = {
  coffee: { href: '/coffee/home-espresso-setup', title: 'Home espresso setup guide' },
  wfh: { href: '/wfh/desk-setup-guide', title: 'Desk setup guide' },
  tech: { href: '/tech/kindle-and-e-readers', title: 'Kindle and e-reader guide' },
  books: { href: '/books', title: 'All book lists' },
}

const techTitles: Record<string, string> = {
  '/tech/valentines-day-gifts-for-kindle-readers': "Valentine's Day gifts for readers",
  '/tech/which-kindle-to-buy': 'Which Kindle to buy',
  '/tech/best-noise-cancelling-headphones': 'Best noise-cancelling headphones',
  '/tech/best-portable-power-banks': 'Best portable power banks',
  '/tech/best-digital-picture-frames': 'Best digital picture frames',
  '/tech/best-bluetooth-speakers': 'Best Bluetooth speakers',
  '/tech/best-laptops-for-college-students': 'Best laptops for college students',
  '/tech/airpods-pro-vs-sony-wf-1000xm5': 'AirPods Pro vs Sony WF-1000XM5',
  '/tech/best-budget-monitors': 'Best budget monitors',
  '/tech/best-wireless-earbuds': 'Best wireless earbuds',
  '/tech/best-mechanical-keyboards': 'Best mechanical keyboards',
}

const titleMap: Record<string, string> = { ...(titles as Record<string, string>), ...techTitles }
for (const g of buyingGuides) {
  const path = g.path ?? `/${g.silo}/${g.slug}`
  if (!titleMap[path]) titleMap[path] = g.title
}
for (const a of coffeeComparisonArticles) if (!titleMap[`/coffee/${a.slug}`]) titleMap[`/coffee/${a.slug}`] = a.title
for (const a of wfhComparisonArticles) if (!titleMap[`/wfh/${a.slug}`]) titleMap[`/wfh/${a.slug}`] = a.title

function humanize(path: string) {
  const slug = path.split('/').pop() ?? path
  const text = slug.replace(/-/g, ' ')
  return text.charAt(0).toUpperCase() + text.slice(1)
}

function cleanTitle(title: string) {
  return title.replace(/\s*\((?:19|20)\d\d\)\s*$/, '').trim()
}

// Hide noindexed pages and pages that now redirect into a stronger guide.
const hidden = new Set([...(noindexPaths as string[]), ...Object.keys(legacyRedirects)])

// Every book page on disk, so the related-lists box covers all of them.
function bookPaths(): string[] {
  const root = nodePath.join(process.cwd(), 'app/books')
  const out: string[] = []
  const walk = (dir: string, rel: string) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!e.isDirectory() || e.name.startsWith('[') || e.name.startsWith('(')) continue
      const sub = `${rel}/${e.name}`
      if (fs.existsSync(nodePath.join(dir, e.name, 'page.tsx'))) out.push(`/books${sub}`)
      walk(nodePath.join(dir, e.name), sub)
    }
  }
  walk(root, '')
  return out.sort()
}

export function getSectionLinks(section: RelatedSection): { hub: RelatedLink; links: RelatedLink[] } {
  const paths =
    section === 'coffee'
      ? coffeePages.map((p) => p.url)
      : section === 'wfh'
        ? wfhPages.map((p) => p.url)
        : section === 'tech'
          ? techSlugs.map((s) => `/tech/${s.slug}`)
          : bookPaths()
  const hub = sectionHubs[section]
  const seen = new Set<string>()
  const links: RelatedLink[] = []
  for (const raw of paths) {
    const href = raw.replace('https://bestpickzone.com', '')
    if (href === `/${section}` || href === hub.href || hidden.has(href) || seen.has(href)) continue
    seen.add(href)
    links.push({ href, title: cleanTitle(titleMap[href] ?? humanize(href)) })
  }
  return { hub, links }
}
