import { withSeo } from '@/lib/seo-metadata'
import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/ui/Breadcrumb'
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd'
import ItemListJsonLd from '@/components/seo/ItemListJsonLd'
import { withArticleMetadataDefaults } from '@/lib/article-metadata'

type Stage = 'join' | 'host' | 'gift'

const guides: ReadonlyArray<{ href: string; title: string; text: string; stage: Stage }> = [
  { href: '/mahjong/how-to-learn-mahjong', stage: 'join', title: 'How to Learn American Mahjong', text: 'The tiles, the card, the Charleston and practice games, in the order to tackle them.' },
  { href: '/mahjong/mahjong-set-vs-mahjong-card', stage: 'join', title: "Mahjong card or set, 2026 or 2027", text: "Which year's card to buy for your first game, when the 2027 card arrives, and what a set leaves out." },
  { href: '/mahjong/best-mahjong-cards', stage: 'join', title: 'Best Mahjong Cards', text: 'Pick the right year, and choose between standard and large print.' },
  { href: '/mahjong/best-book-to-learn-mahjong', stage: 'join', title: "Best mahjong books by style", text: "Seven books matched to American, Chinese and riichi play, including a free one and when you need no book at all." },
  { href: '/mahjong/how-to-choose-a-mahjong-set', stage: 'join', title: 'One Mahjong Set for American, Chinese and Riichi?', text: 'Tile counts for each game, and a chart of which games the set you own can play.' },
  { href: '/mahjong/best-mahjong-sets-for-beginners', stage: 'host', title: "Best mahjong set for beginners", text: "One first-set pick, with six sets compared on tile size, weight and the parts you would still have to buy." },
  { href: '/mahjong/best-american-mahjong-sets-on-amazon', stage: 'host', title: "How to read an American mahjong set listing", text: "What must be in the box, where the 166 tiles come from, and which price tiers leave out racks or pushers." },
  { href: '/mahjong/best-mahjong-racks-pushers-oversized-tiles', stage: 'host', title: "Mahjong rack size chart", text: "Find the rack length for your tile width, with the hand and wall sums done for you." },
  { href: '/mahjong/best-folding-tables-for-mahjong', stage: 'host', title: "Mahjong table size guide", text: "See to scale how much room 34, 36 and 38.5 inch tables leave once racks, walls and cards are down." },
  { href: '/mahjong/best-mahjong-mats-for-small-tables', stage: 'host', title: "Mahjong mat fit chart", text: "Look up your table and see which mats lie flat, which hang over, and how much room four racks get." },
  { href: '/mahjong/mahjong-gifts', stage: 'gift', title: 'Mahjong Gifts for Players', text: 'Ideas at several budgets for someone who already plays, or is about to.' },
  { href: '/mahjong/best-mahjong-accessories', stage: 'gift', title: "Mahjong accessories to buy first", text: "Which extras a new American player needs, which come with the set, and the one measurement to take for each." },
  { href: '/mahjong/best-carrying-bags-for-american-mahjong-sets', stage: 'gift', title: "Mahjong bag fit chart", text: "Match your racks to seven bags by the length the seller says fits, then check tiles and mat." },
  { href: '/mahjong/best-travel-mahjong-sets', stage: 'gift', title: "Travel mahjong sets by weight", text: "Mini and full-size American sets by weight and tile size, with the table space each needs and which fit in a cabin bag." },
]

const stages: ReadonlyArray<{ id: Stage; heading: string; text: string }> = [
  { id: 'join', heading: 'I am joining a game', text: 'You need to know the rules and bring a card. The host has the rest.' },
  { id: 'host', heading: 'I am hosting', text: 'Start with the set. Its tile width decides the racks, and the racks decide the table and mat.' },
  { id: 'gift', heading: 'I am buying a gift, or taking a set on the road', text: 'Ask what they own first. A second mat is less use than a bag that fits their racks.' },
]

const fit = [
  ['Mini, 0.5 in', '9.5 in', 'The small racks sold with the set', 'Any card table', 'Lies flat at 31 to 33 in', 'The case it came in'],
  ['Standard, 0.9 in', '17.1 in', '18 in', '34 in. Better at 36 in', '31 to 33 in on a 34 in table', 'One rated for 18 in racks'],
  ['Large, 1 in', '19 in', '20 in', '38.5 in, or 34 in with cards off the table', '31 to 33 in on a 34 in table, up to 34 in on a 36', 'One rated for 20 in racks'],
] as const

const night = [
  ['Tiles', '152', 'Host', 'No'],
  ['Racks', '4', 'Host', 'No. You need somewhere to stand 13 tiles'],
  ['Current card', '4, one each', 'Every player', 'No. It lists the winning hands'],
  ['Dice', '2', 'Host', 'Use a phone app'],
  ['Pushers', '4', 'Host', 'Yes. Slide the wall by hand'],
  ['Mat', '1', 'Host', 'Yes. A tablecloth quiets the tiles too'],
] as const

const steps = [
  { title: '1. Ask which mahjong your group plays', text: 'American uses 152 tiles, jokers and a yearly card. Chinese uses 144 and no jokers. Japanese riichi uses 136. The three have different winning hands, so lessons for one will not get you through a game of another. This section is mostly about American.', href: '/mahjong/how-to-choose-a-mahjong-set', link: 'See which sets play which games' },
  { title: '2. Learn at someone else\u2019s table', text: 'A lesson or a beginner group already has a set. Sit in for two or three sessions before you spend anything. You will find out if you like it, and what size tiles you can read.', href: '/mahjong/how-to-learn-mahjong', link: 'Follow the learning steps' },
  { title: '3. Buy your card', text: 'This is the one thing you need from the start. The National Mah Jongg League puts out a new card every spring, and last year\u2019s hands no longer count at most tables. Check the year before you pay.', href: '/mahjong/best-mahjong-cards', link: 'Choose a card' },
  { title: '4. Buy a set when you want to host', text: 'Only one person in four needs to own one. Look for at least 152 playing tiles with 8 jokers and 8 flowers, four racks, and numbers printed in the corners. Write down the tile width. You will use it for everything else.', href: '/mahjong/best-mahjong-sets-for-beginners', link: 'Compare beginner sets' },
] as const

export const metadata: Metadata = withSeo(withArticleMetadataDefaults({ title: 'American Mahjong for Beginners: Gear Sizes and a First Game Night', description: 'Go from no tiles to a first American mahjong night: which style, card and set, plus a chart of the racks, table, mat and bag that fit your tile size.', alternates: { canonical: 'https://bestpickzone.com/mahjong' } }, { category: 'mahjong', publishedTime: '2026-09-19T00:00:00Z', section: 'Mahjong', url: 'https://bestpickzone.com/mahjong' }), "/mahjong")

const unit = 24
const walls = [
  { y: 58, label: 'Mini tiles: 9.5 in', length: 9.5 },
  { y: 118, label: 'Standard tiles: 17.1 in', length: 17.1 },
  { y: 178, label: 'Large tiles: 19 in', length: 19 },
] as const

export default function MahjongHubPage() { return <main className="mx-auto max-w-5xl px-4 py-10">
  <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'Mahjong' }]} />
  <ItemListJsonLd name="Mahjong Guides" items={guides.map((guide) => ({ name: guide.title, path: guide.href }))} />
  <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Mahjong' }]} />
  <header className="mb-10 rounded-[2rem] bg-[linear-gradient(135deg,#12343b,#236a62,#8a5a12)] p-8 text-white">
    <p className="text-sm font-bold uppercase tracking-[.2em] text-amber-100">New to mahjong</p>
    <h1 className="mt-3 text-4xl font-black md:text-5xl">American mahjong for beginners</h1>
    <p className="mt-5 max-w-3xl text-lg leading-8 text-teal-50">Find out which style your friends play, sit in on a few games, and buy the current card. Leave the set until you are ready to host. When you do buy one, its tile width tells you what racks, table, mat and bag will fit, and the chart below does that for you.</p>
  </header>

  <section className="mb-10">
    <h2 className="text-3xl font-black text-slate-900">From no tiles to a first game night</h2>
    <div className="mt-6 grid gap-5 md:grid-cols-2">{steps.map((step) => <div key={step.title} className="rounded-[2rem] border border-teal-100 bg-white p-6 shadow-sm"><h3 className="text-xl font-black text-slate-900">{step.title}</h3><p className="mt-3 leading-7 text-slate-700">{step.text}</p><Link href={step.href} className="mt-4 inline-block font-bold text-teal-800 underline">{step.link}</Link></div>)}</div>
  </section>

  <section className="mb-10 rounded-[2rem] border border-amber-100 bg-amber-50 p-7">
    <h2 className="text-3xl font-black text-slate-900">Will it all fit together?</h2>
    <p className="mt-4 max-w-3xl leading-8 text-slate-700">Each player builds a wall 19 tiles long and two high. Multiply the width of one tile by 19 and you have the length your racks need to match. Racks then set the size of the table and the bag.</p>
    <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[720px] border-collapse text-left text-slate-800">
      <caption className="mb-3 text-left font-bold">Start with your tile width and read across</caption>
      <thead><tr className="border-b-2 border-amber-300">{['Tile width', 'Wall length', 'Racks', 'Smallest square table', 'Mat', 'Bag'].map((head) => <th key={head} scope="col" className="p-3">{head}</th>)}</tr></thead>
      <tbody>{fit.map((row) => <tr key={row[0]} className="border-b border-amber-200 align-top">{row.map((cell, index) => index === 0 ? <th key={cell} scope="row" className="p-3">{cell}</th> : <td key={cell} className="p-3">{cell}</td>)}</tr>)}</tbody>
    </table></div>
    <figure className="mt-6"><svg viewBox="0 0 560 262" width="100%" role="img" aria-label="Three mahjong walls drawn to scale against 18 and 20 inch racks. A wall of mini tiles is 9.5 inches, standard tiles make 17.1 inches and fit inside 18, and large tiles make 19 inches and need a 20-inch rack." fontFamily="system-ui,sans-serif">
      <rect width="560" height="262" rx="14" fill="#f8fafc" />
      <text x="20" y="32" fontSize="17" fontWeight="700" fill="#0f172a">One wall of 19 stacks, by tile size</text>
      {walls.map((wall) => <g key={wall.label}><text x="20" y={wall.y} fontSize="15" fill="#0f172a">{wall.label}</text><rect x="20" y={wall.y + 8} width={wall.length * unit} height="26" rx="4" fill="#99f6e4" stroke="#0f766e" /></g>)}
      <path d={`M${20 + 18 * unit} 72V226`} stroke="#b45309" strokeWidth="2" strokeDasharray="6 5" />
      <path d={`M${20 + 20 * unit} 72V226`} stroke="#0f172a" strokeWidth="2" strokeDasharray="6 5" />
      <text x={20 + 18 * unit - 6} y="246" textAnchor="end" fontSize="15" fill="#92400e">18-inch rack</text>
      <text x={20 + 18 * unit + 8} y="246" fontSize="15" fill="#0f172a">20-inch rack</text>
    </svg><figcaption className="mt-2 text-sm text-slate-600">To scale. A large-tile wall runs one inch past an 18-inch rack.</figcaption></figure>
    <p className="mt-4 max-w-3xl leading-8 text-slate-700">The sums behind each column are in the <Link href="/mahjong/best-mahjong-racks-pushers-oversized-tiles" className="font-bold text-teal-800 underline">rack size chart</Link>, the <Link href="/mahjong/best-folding-tables-for-mahjong" className="font-bold text-teal-800 underline">table drawings</Link> and the <Link href="/mahjong/best-mahjong-mats-for-small-tables" className="font-bold text-teal-800 underline">mat fit chart</Link>.</p>
  </section>

  <section className="mb-10 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
    <h2 className="text-3xl font-black text-slate-900">What to put on the table for your first night</h2>
    <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[560px] border-collapse text-left text-slate-800">
      <caption className="mb-3 text-left font-bold">For four people playing American mahjong</caption>
      <thead><tr className="border-b-2 border-slate-300">{['Item', 'How many', 'Who brings it', 'Can you do without?'].map((head) => <th key={head} scope="col" className="p-3">{head}</th>)}</tr></thead>
      <tbody>{night.map((row) => <tr key={row[0]} className="border-b border-slate-200 align-top"><th scope="row" className="p-3">{row[0]}</th><td className="p-3">{row[1]}</td><td className="p-3">{row[2]}</td><td className="p-3">{row[3]}</td></tr>)}</tbody>
    </table></div>
    <p className="mt-5 max-w-3xl leading-8 text-slate-700">Count the tiles before anyone sits down. Four walls of 19 stacks, two high, use all 152. Three players start with 13 tiles and the dealer with 14, so 53 leave the wall and 99 are left to draw. If a wall comes up short, a tile is on the floor or still in the bag.</p>
    <p className="mt-4 max-w-3xl leading-8 text-slate-700">Play the first hands with everyone&rsquo;s tiles face up. It is slow, but nobody has to guess, and the passing at the start of a hand, called the Charleston, makes sense much sooner. Our <Link href="/mahjong/how-to-learn-mahjong" className="font-bold text-teal-800 underline">guide to learning the game</Link> covers the order of play.</p>
  </section>

  {stages.map((stage) => <section key={stage.id} className="mb-10">
    <h2 className="text-3xl font-black text-slate-900">{stage.heading}</h2>
    <p className="mt-3 max-w-3xl leading-8 text-slate-700">{stage.text}</p>
    <div className="mt-5 grid gap-5 md:grid-cols-2">{guides.filter((guide) => guide.stage === stage.id).map((guide) => <Link key={guide.href} href={guide.href} className="rounded-[2rem] border border-teal-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"><h3 className="text-2xl font-black text-slate-900">{guide.title}</h3><p className="mt-3 leading-7 text-slate-700">{guide.text}</p></Link>)}</div>
  </section>)}

  <section className="rounded-[2rem] bg-teal-50 p-7">
    <h2 className="text-2xl font-black text-slate-900">Where the American game comes from</h2>
    <p className="mt-4 max-w-3xl leading-8 text-slate-700">Mahjong began in China in the 1800s, and the American version is one of its many offshoots. Jokers and the yearly card belong to the American game. Historian Annelise Heinz has written about what it has meant to Chinese American and Jewish American families, and <a className="font-bold text-teal-800 underline" href="https://history.stanford.edu/news/china-us-game-mahjong-shaped-modern-america-says-stanford-scholar" target="_blank" rel="noopener noreferrer">Stanford&rsquo;s article on her work</a> is a good short read before your first lesson.</p>
  </section>
</main> }
