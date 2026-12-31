import Link from "next/link";
import { categories } from "@/lib/deals/recommend";
import { withSeo } from "@/lib/seo-metadata";
export const metadata = withSeo(
  {
    title: "Find a Product: Recommendations for Your Needs",
    description:
      "Choose a shopping category and tell the BestPickZone Deal Agent what you need. Get a product recommendation with a clear reason, tradeoff and source.",
  },
  "/deals",
);
// The question on each card, the thing people forget, and the guide to read next.
const starts: Record<string, { settle: string; miss: string; href: string; guide: string }> = {
  "espresso-machines": {
    settle: "Do you want to steam the milk yourself or have it done for you?",
    miss: "neither machine grinds coffee, so you need a grinder too.",
    href: "/coffee/home-espresso-setup",
    guide: "What you need to make espresso at home",
  },
  "ice-cream-makers": {
    settle: "One pint at a time, or a big batch to share?",
    miss: "you have to freeze something the day before, no matter which one you get.",
    href: "/home-kitchen/which-ninja-creami-to-buy",
    guide: "Which Ninja CREAMi to buy",
  },
  "stand-mixers": {
    settle: "Mostly cakes and cookies, or bread every week?",
    miss: "on some mixers the top tips back, so you need open space above it.",
    href: "/home-kitchen/best-stand-mixers",
    guide: "Stand mixers compared",
  },
  "pizza-ovens": {
    settle: "Will you cook outside with gas or inside with a plug?",
    miss: "you also need a peel, the flat paddle that slides the pizza in.",
    href: "/home-kitchen/ooni-vs-gozney-best-outdoor-pizza-oven",
    guide: "Ooni or Gozney for outdoors",
  },
  "hair-stylers": {
    settle: "Do you care more about curls or about drying?",
    miss: "two boxes with the same name can have different attachments inside.",
    href: "/beauty/dyson-airwrap-vs-shark-flexstyle",
    guide: "Airwrap or FlexStyle",
  },
  "coffee-grinders": {
    settle: "Will you ever make espresso?",
    miss: "the Encore and the Encore ESP are two different grinders.",
    href: "/coffee/best-burr-grinders-french-press-cold-brew",
    guide: "Grinders for French press and cold brew",
  },
  "desktop-controllers": {
    settle: "Do you want buttons to press or dials to turn?",
    miss: "dials only work in programs that support them.",
    href: "/wfh/elgato-stream-deck-mk2-vs-logitech-mx-creative-console",
    guide: "Stream Deck or MX Creative Console",
  },
  "e-readers": {
    settle: "Do you already own Kindle books?",
    miss: "most Kindle books won't open on a Kobo.",
    href: "/tech/which-kindle-to-buy",
    guide: "Which Kindle to buy",
  },
  "wireless-earbuds": {
    settle: "Do you have an iPhone, or an Android phone and a laptop?",
    miss: "ears are different, so make sure you can return them.",
    href: "/tech/best-wireless-earbuds",
    guide: "Wireless earbuds",
  },
  "lego-display-sets": {
    settle: "Will it go on a shelf or on its own table?",
    miss: "these are for adults to display, not for kids to play with.",
    href: "/deals/lego-display-sets",
    guide: "Two Millennium Falcons compared",
  },
};
export default function Page() {
  return (
    <main className="shopping-shell">
      <header className="shopping-hero">
        <p className="shopping-kicker">FIND A PRODUCT</p>
        <h1>What Are You Shopping For?</h1>
        <p>
          Pick a category and answer one question. We&rsquo;ll name a product,
          tell you why it fits and tell you what&rsquo;s wrong with it. We keep
          it to two or three choices in each one.
        </p>
        <Link className="shopping-text-link" href="/deal-agent">
          Or just type what you need →
        </Link>
      </header>
      <div className="shopping-category-grid">
        {categories.map((c) => (
          <Link
            className="shopping-category-card"
            href={`/deals/${c.slug}`}
            key={c.slug}
          >
            <span className="shopping-card-arrow" aria-hidden="true">
              ↗
            </span>
            <h2>{c.title}</h2>
            <p>{starts[c.slug]?.settle ?? c.question}</p>
            <span>See our pick →</span>
          </Link>
        ))}
      </div>
      <section className="shopping-guide" aria-labelledby="starts-heading">
        <h2 id="starts-heading">Don&rsquo;t forget these</h2>
        <div className="shopping-guide-prose">
          <p>
            It&rsquo;s easy to get the right thing home and find out you need
            one more thing. Check yours before you pay.
          </p>
          <ul className="shopping-checklist">
            {categories.map(
              (c) =>
                starts[c.slug] && (
                  <li key={c.slug}>
                    <strong>{c.title}:</strong> {starts[c.slug].miss}{" "}
                    <Link href={starts[c.slug].href}>
                      {starts[c.slug].guide}
                    </Link>
                  </li>
                ),
            )}
          </ul>
          <h2 className="!mt-10">If yours isn&rsquo;t on the list</h2>
          <p>
            We have a lot more in our guides for{" "}
            <Link href="/home-kitchen">home and kitchen</Link>,{" "}
            <Link href="/coffee">coffee</Link>, <Link href="/tech">tech</Link>{" "}
            and <Link href="/wfh">home offices</Link>.
          </p>
          <p>
            Already know what you want and waiting for a better price? Here&rsquo;s{" "}
            <Link href="/deal-alerts">how to get a price drop alert</Link>.
          </p>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: categories.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.title,
              url: `https://bestpickzone.com/deals/${c.slug}`,
            })),
          }),
        }}
      />
    </main>
  );
}
