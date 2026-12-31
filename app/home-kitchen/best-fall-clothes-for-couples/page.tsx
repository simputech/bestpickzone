import { withSeo } from '@/lib/seo-metadata'
import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/ui/Breadcrumb'
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd'
import ItemListJsonLd from '@/components/seo/ItemListJsonLd'
import { withArticleMetadataDefaults } from '@/lib/article-metadata'
import { verifiedAmazonProductUrl } from '@/lib/amazon-verified-asins'

const url = 'https://bestpickzone.com/home-kitchen/best-fall-clothes-for-couples'
const date = '2026-09-19T00:00:00Z'
const updatedDate = '2026-10-28T00:00:00Z'
const tag = 'bpzmaq-20'
const amazon = (query: string) => verifiedAmazonProductUrl(query, tag) ?? `https://www.amazon.com/s?k=${encodeURIComponent(query).replace(/%20/g, '+')}&tag=${tag}`
const title = 'What to Wear for Fall Couple Photos'
const description = 'Simple fall photo outfits for couples: six color pairs that look good together, what to wear with leaves or brick behind you, and which clothes to skip.'

export const metadata: Metadata = withSeo(withArticleMetadataDefaults({
  title, description, alternates: { canonical: url },
  keywords: ['what to wear fall couple photos', 'fall couple outfits', 'fall photo colors', 'coordinated fall outfits for couples'],
  openGraph: { title, description, url, type: 'article' },
  twitter: { card: 'summary_large_image', title, description },
}, { category: 'home-kitchen', publishedTime: date, modifiedTime: updatedDate, section: 'Lifestyle', url, tags: ['fall clothes', 'couples outfits', 'photo outfits'] }), "/home-kitchen/best-fall-clothes-for-couples")

const outfits = [
  { name: 'Rust and cream', where: 'Evergreens, an open field or a city street', one: 'Rust sweater, dark jeans, brown ankle boots', two: 'Cream sweater, olive pants, brown boots', thread: 'Brown boots on both of you', note: 'Start here if you have no idea what to wear. Rust gets lost in orange leaves, so stand somewhere else.', product: 'rust crewneck sweater', query: 'rust crewneck sweater' },
  { name: 'Navy and camel', where: 'Red or orange leaves, brick or a nice restaurant', one: 'Navy sweater, gray pants, dark shoes', two: 'Camel coat or cardigan over a white tee, dark jeans', thread: 'Dark blue in both outfits', note: 'This is the dressiest pair. Camel is a light golden tan, and both pieces are easy to wear again to work.', product: 'navy crewneck sweater', query: 'navy crewneck sweater' },
  { name: 'Burgundy and gray', where: 'Gold leaves', one: 'Burgundy sweater or knit dress with black tights or pants', two: 'Light gray sweater, dark jeans', thread: 'Dark, plain bottoms', note: 'The gray keeps the dark red from taking over the picture. In a field of pale grass, put the person in gray in front of some trees.', product: 'burgundy sweater', query: 'burgundy crewneck sweater' },
  { name: 'Forest green and mustard', where: 'Brick, bare trees or a pumpkin patch', one: 'Forest green corduroy shirt, tan pants', two: 'Mustard sweater, dark jeans', thread: 'Thick, cozy fabrics on both of you', note: 'This is the brightest pair, so keep everything else plain. Skip it if there are yellow leaves behind you.', product: 'forest green corduroy shirt', query: 'forest green corduroy shirt' },
  { name: 'Olive plaid and cream', where: 'Gold leaves, a farm stand or the woods', one: 'Olive and cream plaid flannel shirt, dark jeans', two: 'Plain cream sweater, dark jeans', thread: 'The cream in the plaid matches the sweater', note: 'Only one of you wears a pattern. The other picks one color out of it.', product: 'olive plaid flannel shirt', query: 'olive green plaid flannel shirt' },
  { name: 'Dusty blue and charcoal', where: 'Orange leaves, a lake or a cloudy day', one: 'Dusty blue button-up shirt, charcoal pants', two: 'Charcoal sweater, light jeans', thread: 'Some blue and some dark gray on each of you', note: 'Pick this if you don’t like orange and yellow on you. Blue still looks great next to fall leaves.', product: 'dusty blue button-front shirt', query: 'dusty blue button down shirt' },
]

const link = 'font-semibold text-amber-800 underline underline-offset-2'
const cell = 'border-b border-slate-200 p-3 text-left align-top'
const h2 = 'text-3xl font-black text-slate-900'
const text = 'mt-4 leading-8 text-slate-700'

export default function Page() { return <main className="mx-auto max-w-5xl px-4 py-10">
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: title, description, datePublished: date, dateModified: updatedDate, mainEntityOfPage: url, author: { '@type': 'Person', name: 'Casey Rowan', url: 'https://bestpickzone.com/about' } }) }} />
  <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'Home & Kitchen', path: '/home-kitchen' }, { name: 'Fall Couple Photo Outfits' }]} /><ItemListJsonLd name="Fall outfit pairs for couple photos" items={outfits.map((x, i) => ({ name: x.name, path: `/home-kitchen/best-fall-clothes-for-couples#pick-${i + 1}` }))} />
  <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Home & Kitchen', href: '/home-kitchen' }, { label: 'Fall Couple Photo Outfits' }]} />
  <section className="mb-10 rounded-[2rem] bg-[linear-gradient(135deg,#4a2714,#9a4e18,#b45309)] p-8 text-white"><p className="text-sm font-bold uppercase tracking-[.2em] text-amber-200">Fall photo outfits</p><h1 className="mt-3 max-w-4xl text-4xl font-black leading-tight md:text-5xl">{title}</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-amber-50">Have one person wear a light top and the other wear a darker one, then match something small, like brown boots or dark jeans. You&#39;ll look like you go together without looking like twins. A rust sweater next to a cream one is the easiest place to start. If you&#39;ll be standing in front of red or orange leaves, wear navy and camel instead.</p><p className="mt-5 text-sm text-amber-100">BestPickZone participates in the Amazon Services LLC Associates Program. We may earn a commission when you buy through links here, at no extra cost to you.</p></section>

  <figure className="mb-10"><img src="/images/guides/best-fall-clothes-for-couples-two-outfits.webp" width="1200" height="800" alt="Two fall outfits laid side by side: a rust sweater with dark jeans and a cream sweater with olive pants, both with brown boots" className="h-auto w-full rounded-2xl" /><figcaption className="mt-2 text-sm text-slate-600">The sweaters are different colors, and the brown boots tie the two outfits together.</figcaption></figure>

  <section className="mb-12">
    <h2 className={h2}>Six outfits that work</h2>
    <p className={text}>Either of you can wear either side. You don&#39;t need the exact pieces, just the colors. Pick the pair that&#39;s closest to what you already own.</p>
    <div className="mt-6 grid gap-6 md:grid-cols-2">{outfits.map((x, i) => <article id={`pick-${i + 1}`} key={x.name} className="scroll-mt-24 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-2xl font-black text-slate-900">{x.name}</h3><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-700"><li><strong>One of you:</strong> {x.one}</li><li><strong>The other:</strong> {x.two}</li><li><strong>What matches:</strong> {x.thread}</li><li><strong>Good places to stand:</strong> {x.where}</li></ul><p className="mt-4 leading-7 text-slate-700">{x.note}</p><p className="mt-4"><a href={amazon(x.query)} target="_blank" rel="sponsored noopener" data-product-name={x.product} className={link}>Search Amazon for the {x.product}</a></p></article>)}</div>
  </section>

  <section className="mb-12">
    <h2 className={h2}>Why one light and one dark?</h2>
    <p className={text}>Couples stand close in pictures. If your tops are about the same darkness, your arms and shoulders blend into one big shape when you hug. That can happen even when the colors are different. Rust and olive don&#39;t look alike in the closet, but they&#39;re almost equally dark in a photo.</p>
    <p className={text}>Put a light top next to a dark one and people can see both of you.</p>
    <figure className="mt-6"><svg viewBox="0 0 560 400" width="100%" role="img" fontFamily="system-ui,sans-serif" aria-label="Fall clothing colors in three groups. Light: cream, light gray, camel, mustard and dusty blue. In between: rust and olive, which go best with cream. Dark: charcoal, forest green, burgundy and navy. Pick one light top and one dark top."><rect width="560" height="400" rx="14" fill="#f8fafc"/><text x="280" y="36" fontSize="17" fontWeight="700" textAnchor="middle" fill="#0f172a">Pick one light top and one dark top</text><text x="100" y="74" fontSize="17" fontWeight="700" textAnchor="middle" fill="#166534">Light</text><rect x="24" y="88" width="152" height="42" rx="6" fill="#F1E7D0" stroke="#475569"/><text x="100" y="115" fontSize="15" textAnchor="middle" fill="#0f172a">Cream</text><rect x="24" y="138" width="152" height="42" rx="6" fill="#A9ABAD" stroke="#475569"/><text x="100" y="165" fontSize="15" textAnchor="middle" fill="#0f172a">Light gray</text><rect x="24" y="188" width="152" height="42" rx="6" fill="#C19A6B" stroke="#475569"/><text x="100" y="215" fontSize="15" textAnchor="middle" fill="#0f172a">Camel</text><rect x="24" y="238" width="152" height="42" rx="6" fill="#C9972B" stroke="#475569"/><text x="100" y="265" fontSize="15" textAnchor="middle" fill="#0f172a">Mustard</text><rect x="24" y="288" width="152" height="42" rx="6" fill="#7D97AB" stroke="#475569"/><text x="100" y="315" fontSize="15" textAnchor="middle" fill="#0f172a">Dusty blue</text><text x="280" y="74" fontSize="17" fontWeight="700" textAnchor="middle" fill="#92400e">In between</text><rect x="204" y="88" width="152" height="42" rx="6" fill="#A8482A" stroke="#475569"/><text x="280" y="115" fontSize="15" textAnchor="middle" fill="#ffffff">Rust</text><rect x="204" y="138" width="152" height="42" rx="6" fill="#5E6238" stroke="#475569"/><text x="280" y="165" fontSize="15" textAnchor="middle" fill="#ffffff">Olive</text><text x="460" y="74" fontSize="17" fontWeight="700" textAnchor="middle" fill="#0f172a">Dark</text><rect x="384" y="88" width="152" height="42" rx="6" fill="#3A3D42" stroke="#475569"/><text x="460" y="115" fontSize="15" textAnchor="middle" fill="#ffffff">Charcoal</text><rect x="384" y="138" width="152" height="42" rx="6" fill="#28452F" stroke="#475569"/><text x="460" y="165" fontSize="15" textAnchor="middle" fill="#ffffff">Forest green</text><rect x="384" y="188" width="152" height="42" rx="6" fill="#6B1F2E" stroke="#475569"/><text x="460" y="215" fontSize="15" textAnchor="middle" fill="#ffffff">Burgundy</text><rect x="384" y="238" width="152" height="42" rx="6" fill="#1F2A44" stroke="#475569"/><text x="460" y="265" fontSize="15" textAnchor="middle" fill="#ffffff">Navy</text><text x="280" y="372" fontSize="16" textAnchor="middle" fill="#0f172a">Wearing rust or olive? Put cream next to it.</text></svg><figcaption className="mt-2 text-sm text-slate-600">Take one from the left and one from the right. Shades vary, so go by how your own clothes look.</figcaption></figure>
    <p className={text}>You can check this at home in a minute. Lay both tops on the bed near a window and take a picture with your phone. Then switch the picture to black and white. If you can&#39;t tell the tops apart, change one of them.</p>
    <p className={text}>What if you both love navy? One of you can wear an open jacket over a white tee or add a light scarf. You just need something light between the two of you.</p>
  </section>

  <section className="mb-12">
    <h2 className={h2}>Think about what&#39;s behind you</h2>
    <p className={text}>Your clothes can disappear into the background, too. A mustard sweater looks great on a gray street. In front of a yellow maple tree, it&#39;s almost the same color as the leaves.</p>
    <figure className="mt-6"><img src="/images/guides/best-fall-clothes-for-couples-leaf-test.webp" width="1200" height="800" loading="lazy" alt="A mustard sweater and a navy sweater hanging in front of golden leaves. The mustard one blends in and the navy one stands out" className="h-auto w-full rounded-2xl" /><figcaption className="mt-2 text-sm text-slate-600">If your photos will be under yellow trees, leave the mustard sweater at home.</figcaption></figure>
    <p className={text}>Ask your photographer where you&#39;ll be standing, or go look a day or two before. Gold leaves call for dark colors like navy and burgundy. Evergreens are dark already, so cream and camel show up best. This covers the most common spots.</p>
    <div className="mt-6 overflow-x-auto" role="region" aria-label="What to wear for each photo background" tabIndex={0}><table className="w-full border-collapse text-sm leading-6 text-slate-800"><thead className="bg-amber-50"><tr><th scope="col" className={cell}>Behind you</th><th scope="col" className={cell}>Wear</th><th scope="col" className={cell}>Skip</th></tr></thead><tbody>
      <tr><th scope="row" className={cell}>Gold leaves</th><td className={cell}>Navy or burgundy</td><td className={cell}>Mustard, camel</td></tr>
      <tr><th scope="row" className={cell}>Orange leaves</th><td className={cell}>Navy or cream</td><td className={cell}>Rust</td></tr>
      <tr><th scope="row" className={cell}>Evergreens</th><td className={cell}>Cream or camel</td><td className={cell}>Forest green, charcoal</td></tr>
      <tr><th scope="row" className={cell}>Dry grass</th><td className={cell}>Burgundy or forest green</td><td className={cell}>Light gray, camel</td></tr>
      <tr><th scope="row" className={cell}>Red brick</th><td className={cell}>Cream or dusty blue</td><td className={cell}>Rust</td></tr>
    </tbody></table></div>
    <p className={text}>Only one of you has to stand out from the background. The other can wear something closer to it, as long as your two tops still look different from each other.</p>
  </section>

  <section className="mb-12">
    <h2 className={h2}>You probably only need to buy one thing</h2>
    <p className={text}>Look in your closets before you shop. You may already have dark jeans and a navy, gray or cream sweater between you. Build around that and buy the other top.</p>
    <ul className="mt-4 list-disc space-y-3 pl-6 leading-8 text-slate-700"><li>If you have navy, charcoal or burgundy, buy cream, camel or light gray.</li><li>If you have light gray or camel, buy navy or burgundy.</li><li>If you have rust or olive, buy cream.</li></ul>
    <p className={text}>Cream is the safest thing to buy because it goes with every dark color here. The downside is that it shows makeup, coffee and dirt, so put it on last and bring a stain wipe.</p>
    <p className={text}>Order early enough to exchange it. When it comes, put it on, sit down and give each other a hug. If it rides up and shows your stomach, it&#39;ll do that in the pictures, too.</p>
  </section>

  <section className="mb-12">
    <h2 className={h2}>What not to wear</h2>
    <p className={text}>Skip bright neon colors. They can throw color onto your face, and Shutterfly&#39;s photo guide says neon makes <a href="https://www.shutterfly.com/ideas/best-colors-for-family-photos/" className={link}>a bright spot that pulls the eye away from faces</a>.</p>
    <p className={text}>Leave big logos at home as well. JCPenney&#39;s portrait studio says to <a href="https://jcpportraits.com/photo_tips_ideas/what-to-wear-for-professional-headshots/" className={link}>wear solid colors and hide the logo</a> so people look at your face. It also warns that shiny fabric like satin can catch the flash.</p>
    <p className={text}>One pattern between the two of you is plenty. If you both want to wear plaid, one of you can wear it open over a plain tee. Stay away from thin stripes and tiny checks, because they can look wavy on a phone screen.</p>
    <p className={text}>Don&#39;t forget your shoes. In a full-body picture, bright white sneakers under dark jeans grab attention. Brown or black boots are a better bet.</p>
  </section>

  <section className="mb-12">
    <h2 className={h2}>If it&#39;s cold, plan the coats</h2>
    <p className={text}>Once you put a coat on, that&#39;s your outfit. Nobody will see the sweater you picked. So use the same rule for coats: one light, one dark. A camel coat next to a navy one looks great. If you both have dark puffy coats, one of you can unzip yours over a light sweater.</p>
    <p className={text}>Thin thermal shirts help, too. Wear one under your sweater and you can leave the coat in the car for a few minutes at a time.</p>
  </section>

  <section className="mb-12">
    <h2 className={h2}>Bringing the kids?</h2>
    <p className={text}>Pick your own two colors first, then give each kid something that goes with them. If you&#39;re in navy and camel, one could wear a cream dress and the other a gray sweater. Stop at three or four colors for the whole family.</p>
  </section>

  <section className="mb-12 rounded-[2rem] bg-amber-50 p-7"><h2 className="text-2xl font-black text-slate-900">When to match exactly</h2>
    <p className={text}>If you&#39;re doing holiday pajamas or team shirts, go all the way and wear the same thing. Being a little bit matched just looks like a mistake. And if your photographer sends you a color guide, use that over ours, because they know the spot and the light.</p>
    <p className={text}>No camera, just a day outside? Wear what&#39;s warm and see <Link href="/home-kitchen/best-picnic-essentials" className={link}>how much ice to pack for a picnic</Link>.</p>
  </section>

  <p><a href={amazon('cream crewneck sweater')} target="_blank" rel="sponsored noopener" data-product-name="cream crewneck sweater" className="amazon-price-button inline-flex rounded-full bg-amber-400 px-6 py-4 text-sm font-bold text-slate-950 hover:bg-amber-300">Search Amazon for the cream crewneck sweater</a></p>
</main> }
