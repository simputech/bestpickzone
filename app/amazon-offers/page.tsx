import { withSeo } from '@/lib/seo-metadata'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { bountyArticles, bountyBase, bountyPath } from '@/lib/bounty-data'
const compareHtml = `<h2>Which one should you get?</h2>
<p><strong>You order small things all the time.</strong> Get <a href="/amazon-offers/is-amazon-prime-paid-membership-worth-it">Prime</a>. It's worth it at about 20 orders a year that are under $35 and can't wait. Bigger orders usually ship free to everybody.</p>
<p><strong>You're 18 to 24, in college, or on SNAP or Medicaid.</strong> Don't pay full price. <a href="/amazon-offers/prime-for-young-adults-trial">Prime for Young Adults</a> and <a href="/amazon-offers/prime-access-eligibility-value">Prime Access</a> give you Prime for about half as much.</p>
<p><strong>You read a couple of ebooks a month.</strong> Try <a href="/amazon-offers/kindle-unlimited-free-trial-reading-test">Kindle Unlimited</a>, now called Kindle+. You borrow as many books as you want, but they go back when you cancel. Make sure it has the books you like first.</p>
<p><strong>You listen to a book a month.</strong> Get <a href="/amazon-offers/audible-standard-free-trial">Audible</a>. The Standard plan is cheaper, but you lose your books when you stop paying. The Premium plan lets you keep them.</p>
<p><strong>You buy supplies for your own business.</strong> Open a free <a href="/amazon-offers/amazon-business-account-for-small-business">Amazon Business</a> account. You probably don't need the paid membership.</p>
<p><strong>None of those sounds like you?</strong> Then don't buy any of them. Fill your cart to $35 before you order and borrow ebooks and audiobooks from your library.</p>
<h2>What each one costs</h2>
<p>Here are rough prices as of December 2026. Each one is a separate bill. Prime doesn't come with Kindle Unlimited or an Audible plan.</p>
<table><thead><tr><th>Membership</th><th>About how much</th><th>What it's for</th><th>Skip it if</th></tr></thead><tbody>
<tr><td>Prime</td><td>$15 a month or $140 a year</td><td>Fast free delivery</td><td>You can wait and fill a cart</td></tr>
<tr><td>Prime for Young Adults</td><td>$7.50 a month or $70 a year</td><td>Prime at 18 to 24 or in college</td><td>A parent shares Prime with you</td></tr>
<tr><td>Prime Access</td><td>$7 a month</td><td>Prime with SNAP or Medicaid</td><td>You rarely order</td></tr>
<tr><td>Kindle Unlimited</td><td>$12 a month</td><td>Borrowing ebooks</td><td>You want new bestsellers</td></tr>
<tr><td>Audible Standard</td><td>$9 a month</td><td>One audiobook a month</td><td>You want to keep books</td></tr>
<tr><td>Audible Premium</td><td>$15 a month or $150 a year</td><td>Audiobooks you keep</td><td>You finish a few a year</td></tr>
<tr><td>Amazon Business</td><td>Free account</td><td>Work supplies</td><td>You rarely buy for work</td></tr>
</tbody></table>
<p>The Prime prices are from <a href="https://www.nerdwallet.com/finance/learn/amazon-prime-benefits-cost-worth">NerdWallet</a>, the Audible ones are from <a href="https://beforeyoucart.com/tablets/audible-standard-vs-premium/">Before You Cart</a> and the Kindle one is from <a href="https://www.findsubscriptionboxes.com/subscription-box-news/amazon-kindle-plus-subscription/">a report on the name change</a>. Before you sign up for anything, look for the date and amount of your first charge. A free trial should say you'll pay nothing today.</p>`
const photos: Record<string, string> = {
 "is-amazon-prime-paid-membership-worth-it": "prime-small-order-doorstep",
 "prime-for-young-adults-trial": "prime-young-adults-dorm-desk",
 "prime-access-eligibility-value": "prime-access-paperwork-table",
 "amazon-business-account-for-small-business": "amazon-business-packing-table",
 "audible-standard-free-trial": "audible-listening-dishes",
 "audible-premium-plus-annual-membership": "audible-annual-car-listening",
 "audible-12-month-gift-membership": "audible-gift-headphones-card",
 "kindle-unlimited-24-month-gift": "kindle-gift-reading-chair",
 "kindle-unlimited-free-trial-reading-test": "kindle-ten-book-stack",
 "prime-free-trial-before-prime-day": "prime-trial-plan-notebook"
}
const title = 'Which Amazon Membership Is Worth Paying For?'
const description = 'Most people need one Amazon membership or none. See who should get Prime, half-price Prime, Audible, Kindle Unlimited or Amazon Business, and who can skip.'
export const metadata:Metadata=withSeo({title:'Which Amazon Membership Is Worth It?',description,alternates:{canonical:bountyBase+'/amazon-offers'},openGraph:{title:'Which Amazon Membership Is Worth It?',description,url:bountyBase+'/amazon-offers',images:[bountyBase+'/media/bounties/prime-free-trial-before-prime-day.png']}})
export default function OffersHub(){return <main className="mx-auto max-w-6xl px-4 py-10"><header className="rounded-3xl bg-slate-950 p-7 text-white md:p-12"><p className="font-bold uppercase tracking-widest text-amber-300">BestPickZone • Memberships</p><h1 className="mt-4 text-4xl font-black md:text-5xl">{title}</h1><p className="mt-5 max-w-3xl text-lg text-slate-200">Most people need one Amazon membership or none at all. If you order small things often, get Prime, and see if you can get it for half price first. If you mostly want ebooks or audiobooks, skip Prime and get Kindle Unlimited or Audible instead. Each guide below tells you who should sign up and who shouldn&apos;t.</p><p className="mt-5 text-sm text-slate-300">As an Amazon Associate, BestPickZone earns from qualifying purchases. We may earn bounties from eligible sign-ups through affiliate links.</p></header><section className="comparison-html my-8 overflow-x-auto" aria-label="Membership comparison" dangerouslySetInnerHTML={{__html:compareHtml}}/><div className="my-8 rounded-2xl bg-teal-50 p-6"><h2 className="text-2xl font-bold">Getting ready for Prime Day?</h2><p className="mt-2">Start a free trial about a week before the sale, once the dates are out. Here&apos;s <Link className="text-teal-800 underline" href="/amazon-offers/prime-free-trial-before-prime-day">how to pick your start date</Link> and <Link className="text-teal-800 underline" href="/amazon-offers/prime-day-trial-video">what to do each day that week</Link>, with a short video.</p></div>{(['Prime','Reading','Business'] as const).map(group=><section key={group} className="my-10"><h2 className="mb-5 text-3xl font-bold">{group==='Reading'?'Reading and listening':group==='Business'?'Buying for work':'Prime'}</h2><div className="grid gap-6 md:grid-cols-2">{bountyArticles.filter(a=>a.group===group).map(a=><Link href={bountyPath(a)} key={a.slug} className="overflow-hidden rounded-2xl border border-slate-200 transition hover:border-teal-700"><Image src={`/images/guides/${photos[a.slug]}.webp`} width={1200} height={800} sizes="(max-width: 768px) 100vw, 576px" alt="" className="aspect-[2/1] w-full object-cover"/><div className="p-6"><h3 className="text-xl font-bold">{a.title}</h3><p className="mt-3 text-slate-600">{a.description}</p><p className="mt-4 font-semibold text-teal-800">Read the guide →</p></div></Link>)}</div></section>)}<p className="mt-8">Continue with our <Link href="/books" className="underline">book guides</Link>, <Link href="/wfh" className="underline">work-from-home comparisons</Link>, or <Link href="/home-kitchen" className="underline">home and kitchen guides</Link>.</p></main>}
