import Link from "next/link";
import DealAgent from "@/components/deals/DealAgent";
import { categories } from "@/lib/deals/recommend";
import { withSeo } from "@/lib/seo-metadata";
export const metadata = withSeo(
  {
    title: "What to Type in the Deal Agent (With Real Answers)",
    description:
      "Type a product and how you'll use it, and the Deal Agent names one to buy. See what real messages get back, and the wording that makes it come up empty.",
  },
  "/deal-agent",
);
// Each message was run through lib/deals/recommend.ts. Run them again if the matching words change.
const examples = [
  {
    type: "Stand mixer for bread every weekend",
    get: "KitchenAid 5.5-quart bowl-lift",
    why: "“Bread” is the word that did it. That mixer handles more heavy dough. Say “cookies” and you get the smaller KitchenAid Artisan.",
  },
  {
    type: "Coffee grinder for French press, not espresso",
    get: "Baratza Encore",
    why: "It understands “not”. Leave out “not espresso” and you still get this one. But if you want both kinds of coffee, say both and it moves you to the Encore ESP.",
  },
  {
    type: "Pizza oven, no gas",
    get: "Ooni Volt 2",
    why: "You didn’t have to say “electric”. It crossed off the gas oven and showed you what was left.",
  },
  {
    type: "Stream Deck with a knob for volume",
    get: "Elgato Stream Deck +",
    why: "A Stream Deck is a small pad of shortcut buttons for your desk. Only one of the two we picked has knobs.",
  },
];

export default function Page() {
  return (
    <main className="shopping-shell">
      <header className="shopping-hero">
        <p className="shopping-kicker">BESTPICKZONE DEAL AGENT</p>
        <h1>Tell Us What You Need and We’ll Suggest a Product</h1>
        <p>
          Type a product and one thing about how you&rsquo;ll use it, like
          &ldquo;stand mixer for bread every weekend&rdquo;. You&rsquo;ll get
          back the one we&rsquo;d buy, why it fits you and what&rsquo;s wrong
          with it.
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
            That&rsquo;s the whole list. Ask about a vacuum or a blender and it
            won&rsquo;t have an answer.
          </p>
        </aside>
      </div>
      <section className="shopping-guide" aria-labelledby="examples-heading">
        <h2 id="examples-heading">Four messages and what came back</h2>
        <div className="shopping-guide-prose">
          {examples.map((e) => (
            <section key={e.type}>
              <h3>You type: &ldquo;{e.type}&rdquo;</h3>
              <p>
                <strong>It says: {e.get}.</strong> {e.why}
              </p>
            </section>
          ))}
          <h2 className="!mt-10">If you get two or three answers</h2>
          <p>
            It needs one more detail. Say you type &ldquo;e-reader for library
            books&rdquo;. All three of our e-readers can do that, so it shows
            you all three. Now send &ldquo;mostly black and white novels&rdquo;.
            It remembers what you asked and narrows it down to the Kobo Clara
            BW.
          </p>
          <p>
            Phones work the same way. &ldquo;Wireless earbuds&rdquo; gets you
            two pairs. Add &ldquo;I have a Pixel phone&rdquo; and you get the
            Sony WF-1000XM6.
          </p>
          <h2 className="!mt-10">Wording that gets you nothing</h2>
          <p>
            The Deal Agent looks for certain words. It doesn&rsquo;t guess what
            you meant, so small things can trip it up.
          </p>
          <ul className="shopping-checklist">
            <li>
              <strong>Check your spelling.</strong> It&rsquo;s
              &ldquo;espresso&rdquo;, with an s. &ldquo;Expresso machine&rdquo;
              gets no answer.
            </li>
            <li>
              <strong>Name the product.</strong> &ldquo;Something for lattes,
              automatic milk&rdquo; doesn&rsquo;t say what you&rsquo;re buying.
              &ldquo;Espresso machine with automatic milk&rdquo; gets you the
              Breville Bambino Plus.
            </li>
            <li>
              <strong>Don&rsquo;t paste a link.</strong> It can&rsquo;t open
              web pages. Type the model name.
            </li>
          </ul>
          <h2 className="!mt-10">Give it one main use</h2>
          <p>
            This is the mistake that can cost you. Type &ldquo;stand mixer for
            cookies and bread&rdquo; and it picks the smaller mixer, because it
            can&rsquo;t tell which one you do more. If you bake bread every week
            and cookies at Christmas, just say bread.
          </p>
          <h2 className="!mt-10">Bring up money last</h2>
          <p>
            Get your answer first, then send your limit by itself, like
            &ldquo;under $400&rdquo;. It will try to check the price. If it
            can&rsquo;t, it takes the product off the screen, because it
            won&rsquo;t say something fits your budget without knowing. That
            looks like it failed, but it didn&rsquo;t. Type &ldquo;no
            budget&rdquo; and your answer comes back.
          </p>
          <p>Use US dollars, and add tax and shipping yourself.</p>
          <h2 className="!mt-10">What it won&rsquo;t tell you</h2>
          <p>
            Ask for a &ldquo;quiet espresso machine 6 inches wide&rdquo; and it
            shows both of our espresso machines. It skipped
            &ldquo;quiet&rdquo; and it skipped the size, and it doesn&rsquo;t
            say so. Every answer has a link to the maker&rsquo;s details. Check
            the measurements there before you buy.
          </p>
          <p>
            Shopping for a second thing? Press &ldquo;Start over&rdquo; first.
            If you&rsquo;d rather see every pick at once, they&rsquo;re all on{" "}
            <Link href="/deals">our find a product page</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
