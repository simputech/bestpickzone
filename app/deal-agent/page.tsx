import Link from "next/link";
import DealAgent from "@/components/deals/DealAgent";
import { categories } from "@/lib/deals/recommend";
import { withSeo } from "@/lib/seo-metadata";
export const metadata = withSeo(
  {
    title: "Deal Agent: Find a Product That Fits You",
    description:
      "Tell BestPickZone what you are looking for. Get a guided product recommendation with reasons, tradeoffs and manufacturer sources.",
  },
  "/deal-agent",
);
// Each row was run through lib/deals/recommend.ts. Recheck them if the matching words change.
const examples = [
  {
    type: "Coffee grinder for espresso and French press",
    get: "You get the Baratza Encore ESP, because it’s the one made for espresso.",
  },
  {
    type: "Coffee grinder for French press, not espresso",
    get: "You get the regular Baratza Encore. It understands “not”.",
  },
  {
    type: "Stand mixer for bread every weekend",
    get: "You get the KitchenAid with the bowl that lifts, which handles more dough.",
  },
  {
    type: "Pizza oven for an apartment, indoors",
    get: "You get the Ooni Volt 2. It’s electric, so you can use it inside.",
  },
];

export default function Page() {
  return (
    <main className="shopping-shell">
      <header className="shopping-hero">
        <p className="shopping-kicker">BESTPICKZONE DEAL AGENT</p>
        <h1>Tell Us What You Need and We’ll Suggest a Product</h1>
        <p>
          Type the kind of product you want and what you&rsquo;ll use it for,
          like &ldquo;stand mixer for bread every weekend&rdquo;. The Deal Agent
          is a small helper that matches your words to products we picked, then
          tells you why one fits and what its downside is.
        </p>
      </header>
      <div className="shopping-layout">
        <DealAgent />
        <aside className="shopping-why">
          <h2>What you can ask about</h2>
          <nav aria-label="Shopping categories">
            {categories.map((c) => (
              <Link key={c.slug} href={`/deals/${c.slug}`}>
                {c.title} →
              </Link>
            ))}
          </nav>
          <p>
            It only knows these. For a blender or a vacuum it won&rsquo;t have an
            answer.
          </p>
        </aside>
      </div>
      <section className="shopping-guide" aria-labelledby="examples-heading">
        <h2 id="examples-heading">Messages that work</h2>
        <div className="shopping-guide-prose">
          <p>Say the product first. Then add how or where you&rsquo;ll use it.</p>
          <ul className="shopping-checklist">
            {examples.map((e) => (
              <li key={e.type}>
                <strong>&ldquo;{e.type}&rdquo;</strong> {e.get}
              </li>
            ))}
          </ul>
          <p>
            If you only type &ldquo;wireless earbuds&rdquo;, you&rsquo;ll see
            every pair we picked. Add the phone you have and it narrows down to
            one.
          </p>
          <h2 className="!mt-10">Why didn&rsquo;t it find anything?</h2>
          <p>
            Usually because the product is missing. &ldquo;Something for lattes,
            automatic milk&rdquo; gets you nothing. &ldquo;Espresso machine with
            automatic milk&rdquo; gets you the Breville Bambino Plus.
          </p>
          <p>
            It can&rsquo;t open links, so type the model name instead. It only
            understands prices in US dollars.
          </p>
          <h2 className="!mt-10">Ask about price second</h2>
          <p>
            First ask which one fits. Then send your limit, like &ldquo;under
            $220&rdquo;, as your next message. It remembers what you were
            talking about and tries to check the price.
          </p>
          <p>
            If you start with the price and it can&rsquo;t check it, it
            won&rsquo;t show you any product at all. Type &ldquo;no
            budget&rdquo; to get your answer back. Tax and shipping are extra.
          </p>
          <h2 className="!mt-10">Check the size yourself</h2>
          <p>
            It won&rsquo;t know if a machine fits your counter, how loud it is or
            when it can be delivered. It won&rsquo;t warn you that it skipped
            that part, either. Follow the link to the maker&rsquo;s page and look
            there before you buy.
          </p>
          <p>
            Rather look than type? See{" "}
            <Link href="/deals">all the categories on one page</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
