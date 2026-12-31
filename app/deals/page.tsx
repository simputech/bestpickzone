import Link from "next/link";
import { categories } from "@/lib/deals/recommend";
import { withSeo } from "@/lib/seo-metadata";
export const metadata = withSeo(
  {
    title: "What Should You Buy? Straight Answers for 10 Products",
    description:
      "Mixers, espresso machines, earbuds, e-readers and more. Answer one question about how you'll use it and see the exact product we'd buy, right on this page.",
  },
  "/deals",
);
// One question per category. Each choice names a product id from lib/deals/categories.json,
// so the product name shown here always matches the category page and the Deal Agent.
type Start = {
  question: string;
  choices: { id: string; when: string; why: string }[];
  miss: string;
  href: string;
  guide: string;
};
const starts: Record<string, Start> = {
  "espresso-machines": {
    question: "How often do you make lattes?",
    choices: [
      { id: "manual", when: "Now and then", why: "You foam the milk by hand, and it leaves money for a grinder." },
      { id: "automatic", when: "Every day", why: "It foams the milk for you." },
    ],
    miss: "Neither one grinds coffee, so plan on a grinder too.",
    href: "/coffee/best-espresso-grinders-for-breville-bambino",
    guide: "Grinders that work with them",
  },
  "coffee-grinders": {
    question: "Do you own an espresso machine?",
    choices: [
      { id: "espresso", when: "Yes, or you will soon", why: "It makes the tiny changes espresso needs." },
      { id: "filter", when: "No, just drip or French press", why: "It costs less and it's easier to adjust for regular coffee." },
    ],
    miss: "The names are almost the same. Look for “ESP” on the box.",
    href: "/coffee/best-burr-grinders-french-press-cold-brew",
    guide: "Grinders for French press and cold brew",
  },
  "stand-mixers": {
    question: "How much bread do you bake?",
    choices: [
      { id: "everyday", when: "A loaf once in a while", why: "The top tips back, so it's easy to add things and scrape the bowl." },
      { id: "batches", when: "Every week, or big batches", why: "It's built for a lot more heavy dough." },
    ],
    miss: "Leave open space above the first one. It needs room to tip back.",
    href: "/home-kitchen/best-stand-mixers",
    guide: "More stand mixers compared",
  },
  "ice-cream-makers": {
    question: "Does everyone want the same flavor?",
    choices: [
      { id: "frozen-base", when: "No, or you make protein ice cream", why: "It makes one pint at a time, so everybody gets their own." },
      { id: "churn", when: "Yes, one big batch", why: "It makes about three times as much at once." },
    ],
    miss: "Both take planning. You freeze either the mix or the bowl the day before.",
    href: "/home-kitchen/which-ninja-creami-to-buy",
    guide: "Which Ninja CREAMi to buy",
  },
  "pizza-ovens": {
    question: "Do you have an open spot outside?",
    choices: [
      { id: "outdoor", when: "Yes, a yard or patio", why: "It runs on propane and costs a lot less." },
      { id: "indoor", when: "No, it has to be the kitchen", why: "It's electric and safe to use indoors." },
    ],
    miss: "You need a peel, the flat paddle that slides the pizza in.",
    href: "/home-kitchen/best-pizza-peels-ooni-koda-12",
    guide: "Which pizza peel to get",
  },
  "wireless-earbuds": {
    question: "What phone do you have?",
    choices: [
      { id: "apple", when: "An iPhone", why: "You get all the extras Apple built in." },
      { id: "other", when: "Android", why: "Nearly everything works, and it can stay connected to a laptop too." },
    ],
    miss: "Ears are all different, so buy from a store that takes earbuds back.",
    href: "/tech/best-wireless-earbuds",
    guide: "More earbuds, including cheaper ones",
  },
  "e-readers": {
    question: "Do you already own Kindle books?",
    choices: [
      { id: "kindle", when: "Yes", why: "Your books are already there when you sign in." },
      { id: "novels", when: "No, and you mostly read novels", why: "It's small, light and handles library books by itself." },
      { id: "color", when: "No, and you want color", why: "It's for comics, and it has buttons to turn the page." },
    ],
    miss: "Most Kindle books won't open on a Kobo, so switching later is a pain.",
    href: "/tech/which-kindle-to-buy",
    guide: "Which Kindle to buy",
  },
  "hair-stylers": {
    question: "Is your hair curly or coily?",
    choices: [
      { id: "airwrap", when: "Yes", why: "Get the set named Curly+Coily." },
      { id: "dryer", when: "No, it's straight or wavy", why: "It costs about half as much and turns into a regular dryer." },
    ],
    miss: "Two boxes with the same name can have different attachments. Read the list.",
    href: "/beauty/dyson-airwrap-vs-shark-flexstyle",
    guide: "Airwrap or FlexStyle",
  },
  "desktop-controllers": {
    question: "Do you push buttons or turn things up and down?",
    choices: [
      { id: "keys", when: "Buttons, for calls and shortcuts", why: "You get 15, all in view." },
      { id: "dials", when: "Up and down, for sound or photo editing", why: "It adds four knobs." },
    ],
    miss: "Make sure your program works with knobs before you pay for them.",
    href: "/wfh/elgato-stream-deck-mk2-vs-logitech-mx-creative-console",
    guide: "Stream Deck or MX Creative Console",
  },
  "lego-display-sets": {
    question: "Where will the Millennium Falcon go?",
    choices: [
      { id: "shelf", when: "On a normal shelf", why: "It comes with its own stand." },
      { id: "collector", when: "On its own table", why: "It's huge, with more than 7,500 pieces." },
    ],
    miss: "Both are made for adults to display. They aren't toys for a young kid.",
    href: "/deals/lego-display-sets",
    guide: "The two Falcons compared",
  },
};
const order = Object.keys(starts);
const listed = [...categories].sort(
  (a, b) => (order.indexOf(a.slug) + 1 || 99) - (order.indexOf(b.slug) + 1 || 99),
);
export default function Page() {
  return (
    <main className="shopping-shell">
      <header className="shopping-hero">
        <p className="shopping-kicker">FIND A PRODUCT</p>
        <h1>What Are You Shopping For?</h1>
        <p>
          Find it below and answer the question. The product next to your answer
          is the one we&rsquo;d buy. If you want to know what&rsquo;s wrong with
          it before you pay, click its name.
        </p>
        <Link className="shopping-text-link" href="/deal-agent">
          Or type what you need and let the Deal Agent pick →
        </Link>
      </header>
      <div className="shopping-category-grid">
        {listed.map((c) => {
          const s = starts[c.slug];
          return (
            <section className="shopping-option" key={c.slug} aria-labelledby={`start-${c.slug}`}>
              <h2 id={`start-${c.slug}`} className="text-xl font-bold">
                <Link href={`/deals/${c.slug}`}>{c.title}</Link>
              </h2>
              <p className="mt-2 text-base font-semibold">{s?.question ?? c.question}</p>
              <ul className="mt-3 space-y-3 text-base leading-7">
                {s
                  ? s.choices.map((choice) => {
                      const product = c.products.find((p) => p.id === choice.id);
                      return (
                        product && (
                          <li key={choice.id}>
                            {choice.when}:{" "}
                            <Link
                              className="font-bold underline underline-offset-4"
                              href={`/deals/${c.slug}#option-${product.id}`}
                            >
                              {product.name}
                            </Link>
                            . {choice.why}
                          </li>
                        )
                      );
                    })
                  : c.products.map((product) => (
                      <li key={product.id}>
                        <Link
                          className="font-bold underline underline-offset-4"
                          href={`/deals/${c.slug}#option-${product.id}`}
                        >
                          {product.name}
                        </Link>
                      </li>
                    ))}
              </ul>
              {s && (
                <p className="mt-4 text-base leading-7">
                  <strong>Don&rsquo;t forget:</strong> {s.miss}{" "}
                  <Link className="underline underline-offset-4" href={s.href}>
                    {s.guide}
                  </Link>
                </p>
              )}
            </section>
          );
        })}
      </div>
      <section className="shopping-guide" aria-labelledby="between-heading">
        <h2 id="between-heading">Stuck between two?</h2>
        <div className="shopping-guide-prose">
          <p>
            Go by what you did last week and not what you hope to do. If you
            made one latte, you&rsquo;re a &ldquo;now and then&rdquo; person,
            and the cheaper espresso machine is the right one. The same goes for
            bread, pizza and photo editing. People often pay extra for the thing
            they plan to start doing.
          </p>
          <p>
            Earbuds and e-readers are different. There, you&rsquo;re choosing by
            what you already own, so don&rsquo;t let a sale on the other brand
            talk you out of it.
          </p>
          <h2 className="!mt-10">Not on the list?</h2>
          <p>
            We have a lot more in our guides for{" "}
            <Link href="/home-kitchen">home and kitchen</Link>,{" "}
            <Link href="/coffee">coffee</Link>, <Link href="/tech">tech</Link>{" "}
            and <Link href="/wfh">home offices</Link>. If you know what you want
            and you&rsquo;re waiting for a better price, here&rsquo;s{" "}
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
            itemListElement: listed.map((c, i) => ({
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
