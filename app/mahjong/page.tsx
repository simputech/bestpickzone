import { withSeo } from '@/lib/seo-metadata'
import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/ui/Breadcrumb'
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd'
import ItemListJsonLd from '@/components/seo/ItemListJsonLd'
import { withArticleMetadataDefaults } from '@/lib/article-metadata'

type Stage = 'join' | 'host' | 'gift'

const guides: ReadonlyArray<{ href: string; title: string; text: string; stage: Stage }> = [
  { href: '/mahjong/how-to-learn-mahjong', stage: 'join', title: "How to learn American mahjong", text: "What to learn first, and how to get ready for your first real game." },
  { href: '/mahjong/mahjong-set-vs-mahjong-card', stage: 'join', title: "Mahjong card or set: which to buy first", text: "Which to buy first, and whether to get the 2026 or 2027 card." },
  { href: '/mahjong/best-mahjong-cards', stage: 'join', title: "The best mahjong cards", text: "Pick the right year, and choose regular or large print." },
  { href: '/mahjong/best-book-to-learn-mahjong', stage: 'join', title: "The best books to learn mahjong", text: "One pick for each kind of mahjong, including a free one." },
  { href: '/mahjong/best-mahjong-sets-for-beginners', stage: 'host', title: "The best mahjong set for beginners", text: "The one set we'd buy first, plus a backup if it's out of stock." },
  { href: '/mahjong/best-american-mahjong-sets-on-amazon', stage: 'host', title: "What should come in an American mahjong set?", text: "See what a full set includes and the part sellers leave out most often." },
  { href: '/mahjong/how-to-choose-a-mahjong-set', stage: 'host', title: "Can one mahjong set play every game?", text: "Find out which games your set can play and which set covers them all." },
  { href: '/mahjong/best-folding-tables-for-mahjong', stage: 'host', title: "What size table you need for mahjong", text: "How big a table you need, and three folding ones to buy." },
  { href: '/mahjong/best-mahjong-racks-pushers-oversized-tiles', stage: 'host', title: "What size mahjong rack do you need?", text: "Measure one tile to find out if you need 18-inch or 20-inch racks." },
  { href: '/mahjong/best-mahjong-mats-for-small-tables', stage: 'host', title: "What size mahjong mat to buy", text: "Measure your table and find the mat that lies flat on it." },
  { href: '/mahjong/mahjong-gifts', stage: 'gift', title: "Mahjong gifts for players", text: "Ideas for someone who already plays, or is about to." },
  { href: '/mahjong/best-mahjong-accessories', stage: 'gift', title: "Small mahjong accessories worth buying", text: "Card holders, line finders, dice and joker stickers: what to buy and what to skip." },
  { href: '/mahjong/best-carrying-bags-for-american-mahjong-sets', stage: 'gift', title: "Which mahjong bag fits your racks?", text: "Measure your racks, then pick the bag that holds them." },
  { href: '/mahjong/best-travel-mahjong-sets', stage: 'gift', title: "The best travel mahjong sets", text: "A 2-pound set for flying and a full-size one for the car." },
]

const stages: ReadonlyArray<{ id: Stage; heading: string; text: string }> = [
  { id: 'join', heading: 'Joining a game', text: 'You need to learn the basics and bring your own card. Somebody else will have the tiles.' },
  { id: 'host', heading: 'Buying a set and hosting', text: 'Pick the set first. The size of its tiles decides which racks and table you need.' },
  { id: 'gift', heading: 'Gifts, extras and travel', text: "If it's a gift, ask what they already have." },
]

const fit = [
  ['Mini, for travel', 'The ones in the set', 'Any card table'],
  ['Regular, 0.9 inch wide', '18-inch', '34 inches or more'],
  ['Large, 1 inch wide', '20-inch', 'About 38 inches'],
] as const

export const metadata: Metadata = withSeo(withArticleMetadataDefaults({ title: "American Mahjong for Beginners: What to Buy and Learn", description: "New to American mahjong? Start with a lesson and the yearly card. Find our guides to sets, racks, tables, mats, bags, books and gifts, all in one place.", alternates: { canonical: 'https://bestpickzone.com/mahjong' } }, { category: 'mahjong', publishedTime: '2026-09-19T00:00:00Z', section: 'Mahjong', url: 'https://bestpickzone.com/mahjong' }), "/mahjong")

export default function MahjongHubPage() { return <main className="mx-auto max-w-5xl px-4 py-10">
  <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'Mahjong' }]} />
  <ItemListJsonLd name="Mahjong Guides" items={guides.map((guide) => ({ name: guide.title, path: guide.href }))} />
  <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Mahjong' }]} />
  <header className="mb-10 rounded-[2rem] bg-[linear-gradient(135deg,#12343b,#236a62,#8a5a12)] p-8 text-white">
    <h1 className="text-4xl font-black md:text-5xl">American Mahjong Guides for Beginners</h1>
    <p className="mt-5 max-w-3xl text-lg leading-8 text-teal-50">New to mahjong? Play a few games with someone else&rsquo;s tiles first. All you need to bring is the yearly card, a folded sheet that lists the winning hands. Buy a set when you&rsquo;re ready to have people over. These guides help with both.</p>
  </header>

  {stages.map((stage) => <section key={stage.id} className="mb-10">
    <h2 className="text-3xl font-black text-slate-900">{stage.heading}</h2>
    <p className="mt-3 max-w-3xl leading-8 text-slate-700">{stage.text}</p>
    <div className="mt-5 grid gap-5 md:grid-cols-2">{guides.filter((guide) => guide.stage === stage.id).map((guide) => <Link key={guide.href} href={guide.href} className="rounded-[2rem] border border-teal-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"><h3 className="text-2xl font-black text-slate-900">{guide.title}</h3><p className="mt-3 leading-7 text-slate-700">{guide.text}</p></Link>)}</div>
  </section>)}

  <section className="mb-10 rounded-[2rem] border border-amber-100 bg-amber-50 p-7">
    <h2 className="text-3xl font-black text-slate-900">Make sure your gear fits together</h2>
    <p className="mt-4 max-w-3xl leading-8 text-slate-700">Start with the width of one tile. Wider tiles need longer racks, the trays that hold each player&rsquo;s tiles. Longer racks need a bigger table and a longer bag. Buy in that order and you&rsquo;re less likely to have to send something back.</p>
    <div className="mt-5 overflow-x-auto"><table className="w-full border-collapse text-left text-slate-800">
      <thead><tr className="border-b-2 border-amber-300">{['Your tiles', 'Racks', 'Square table'].map((head) => <th key={head} scope="col" className="p-3">{head}</th>)}</tr></thead>
      <tbody>{fit.map((row) => <tr key={row[0]} className="border-b border-amber-200 align-top">{row.map((cell, index) => index === 0 ? <th key={cell} scope="row" className="p-3">{cell}</th> : <td key={cell} className="p-3">{cell}</td>)}</tr>)}</tbody>
    </table></div>
    <p className="mt-4 max-w-3xl leading-8 text-slate-700">If your set came with racks, they already match the tiles. Go straight to <Link href="/mahjong/best-folding-tables-for-mahjong" className="font-bold text-teal-800 underline">the table size guide</Link>.</p>
  </section>

  <section className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
    <h2 className="text-3xl font-black text-slate-900">What to have ready for your first game night</h2>
    <p className="mt-4 max-w-3xl leading-8 text-slate-700">You need four people, one American set with 152 tiles, four racks, dice and a card for each person. A mat is nice, but a tablecloth works. Count the tiles before everyone sits down, because one missing tile can hold up the game.</p>
    <p className="mt-4 max-w-3xl leading-8 text-slate-700">Play the first few hands with everyone&rsquo;s tiles face up. It&rsquo;s slow, but you can help each other and nobody has to guess. Our guide on <Link href="/mahjong/how-to-learn-mahjong" className="font-bold text-teal-800 underline">how to learn American mahjong</Link> goes through it step by step.</p>
    <p className="mt-4 max-w-3xl leading-8 text-slate-700">Make sure your friends play the American game before you buy anything. Chinese and Japanese mahjong have different rules and don&rsquo;t use the yearly card.</p>
  </section>
</main> }
