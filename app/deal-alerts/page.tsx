import Link from "next/link";
import DealAlerts from "@/components/deals/DealAlerts";
import { withSeo } from "@/lib/seo-metadata";
export const metadata = withSeo(
  {
    title: "Deal Watchlist, Price Targets and Email Requests",
    description:
      "Save products and personal price targets in your BestPickZone watchlist. Request opportunity emails with clear delivery and monitoring availability.",
  },
  "/deal-alerts",
);
// Keep this text in step with components/deals/DealAlerts.tsx, app/api/deal-alerts and lib/deals/verified-offers.ts.
export default function Page() {
  return (
    <main className="deal-shell">
      <header className="deal-hero">
        <p className="deal-eyebrow">PRICE ALERTS</p>
        <h1>How to Get an Alert When a Price Drops</h1>
        <p className="deal-lead">
          Use Google. It watches the price for free and emails you when it falls
          below the number you pick. We don&rsquo;t send price alerts ourselves
          right now. You can use the list lower down to write down what
          you&rsquo;re waiting for and the most you want to pay.
        </p>
      </header>
      <section id="track" aria-labelledby="track-heading">
        <h2 id="track-heading">Set up a Google price alert</h2>
        <p>
          This works on a computer or in the Google app, in the US and a few
          other countries.
        </p>
        <ol style={{ listStyle: "decimal", paddingLeft: 24 }}>
          <li>Sign in to your Google account and turn on notifications.</li>
          <li>
            Search for the exact product, like &ldquo;Breville Bambino Plus
            BES500&rdquo;.
          </li>
          <li>
            Open the product and tap <strong>Track price</strong>.
          </li>
          <li>Pick the size or color and type in the price you want.</li>
          <li>
            Tap <strong>OK</strong>. You&rsquo;ll get an email and a
            notification when it drops below your price.
          </li>
        </ol>
        <p>
          Changed your mind? Every email has a link to unsubscribe. If the
          buttons look different on your phone, follow{" "}
          <a href="https://support.google.com/googleshopping/answer/13971184?hl=en">
            Google&rsquo;s own instructions
          </a>
          .
        </p>
      </section>
      <section aria-labelledby="target-heading">
        <h2 id="target-heading">What price should you wait for?</h2>
        <p>
          Look at what it sells for most weeks, not the crossed-out price next to
          it. That one is often higher than anybody pays. Then pick a number
          you&rsquo;d really buy at. If a mixer is usually $350, waiting for $280
          is reasonable. Waiting for $150 means you&rsquo;ll probably never get
          the mixer.
        </p>
        <p>
          If you don&rsquo;t know the usual price, write it down once a week for
          a month. You&rsquo;ll be able to spot a fake sale.
        </p>
        <p>
          Write down the model number too. A low price on last year&rsquo;s
          version or on a box with fewer parts isn&rsquo;t the deal you were
          waiting for.
        </p>
      </section>
      <DealAlerts />
      <section aria-labelledby="list-heading">
        <h2 id="list-heading">What this list does and doesn&rsquo;t do</h2>
        <p>
          <strong>Save on this device</strong> keeps the product and your price
          in this browser. It doesn&rsquo;t check prices, and it won&rsquo;t show
          up on your phone if you saved it on your laptop.
        </p>
        <p>
          <strong>Save email request</strong> keeps your email address in case we
          start sending alerts. No alerts are going out now, and the button is
          grayed out when we can&rsquo;t take requests. If you never confirm, we
          delete the request after 30 days.
        </p>
        <p>
          <strong>Remove</strong> takes a product off the list. It doesn&rsquo;t
          cancel an email request. To do that, use the private link you got when
          you signed up.
        </p>
        <p>
          Haven&rsquo;t picked a product yet? Start with{" "}
          <Link href="/deals">what we&rsquo;d buy in 10 categories</Link>.
        </p>
      </section>
    </main>
  );
}
