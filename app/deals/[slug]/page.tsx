import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories } from "@/lib/deals/recommend";
import guidanceData from "@/lib/deals/category-guidance.json";
import DealAgent from "@/components/deals/DealAgent";
import { withSeo } from "@/lib/seo-metadata";
type Guide = {
  title: string;
  description: string;
  /** Plain heading over the guide. The page title is used when it is missing. */
  heading?: string;
  answer: string;
  overview: string;
  /** Article HTML written for this category: picture, advice and linked sources. */
  body?: string;
  /** Closing HTML, normally one product button. */
  closing?: string;
  /** Order of the blocks after the answer, so each page follows its own subject. */
  order?: string[];
  headings?: { picks?: string; checks?: string; faqs?: string; shortlist?: string };
  sections: { heading: string; text: string }[];
  checks: string[];
  faqs: { question: string; answer: string }[];
  picks: { id: string; fit: string; skip: string; buy?: { href: string; label: string } }[];
  links: { href: string; label: string }[];
  prompt: string;
};
const guidance = guidanceData as unknown as Record<string, Guide>;
const defaultOrder = ["body", "picks", "sections", "checks", "faqs"];
// Wide tables scroll inside their own box on a phone.
const tableHtml = (html: string) =>
  html
    .replace(/<table>/g, '<div class="overflow-x-auto" tabindex="0" role="region" aria-label="Comparison table"><table>')
    .replace(/<\/table>/g, "</table></div>");
export const dynamicParams = false;
export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}
export function generateMetadata({ params }: { params: { slug: string } }) {
  const c = categories.find((c) => c.slug === params.slug);
  return c
    ? withSeo(
        { title: guidance[c.slug].title, description: guidance[c.slug].description },
        `/deals/${c.slug}`,
      )
    : {};
}
export default function Page({ params }: { params: { slug: string } }) {
  const c = categories.find((c) => c.slug === params.slug);
  if (!c) notFound();
  const guide = guidance[c.slug];
  const url = `https://bestpickzone.com/deals/${c.slug}`;
  const headings = guide.headings || {};
  const blocks: Record<string, ReactNode> = {
    body: guide.body ? (
      <div
        key="body"
        className="comparison-html"
        dangerouslySetInnerHTML={{ __html: tableHtml(guide.body) }}
      />
    ) : null,
    picks: (
      <section key="picks" id="compare-options">
        <h2>{headings.picks || c.title}</h2>
        <div className="shopping-comparison">
          {c.products.map((product) => {
            const pick = guide.picks.find((p) => p.id === product.id)!;
            return (
              <section className="shopping-option" key={product.id} id={`option-${product.id}`}>
                <p className="shopping-option-fit">{pick.fit}</p>
                <h3>{product.name}</h3>
                <p><strong>Good for:</strong> {product.reason}</p>
                <p>{product.tradeoff}</p>
                <p className="shopping-option-skip">{pick.skip}</p>
                {pick.buy && (
                  <div className="comparison-html">
                    <a
                      className="amazon-price-button"
                      href={pick.buy.href}
                      target="_blank"
                      rel="sponsored noopener"
                      data-product-name={product.name}
                    >
                      {pick.buy.label}
                    </a>
                  </div>
                )}
                <a href={product.source} target="_blank" rel="noopener noreferrer">
                  Details and specs for the {product.name} ↗
                </a>
              </section>
            );
          })}
        </div>
      </section>
    ),
    sections: guide.sections.length ? (
      <div key="sections" className="shopping-guide-prose">
        {guide.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
          </section>
        ))}
      </div>
    ) : null,
    checks: guide.checks.length ? (
      <section key="checks" id="before-buying" className="shopping-guide-prose">
        <h2>{headings.checks || "Before you buy"}</h2>
        <ul className="shopping-checklist">
          {guide.checks.map((check) => (
            <li key={check}>{check}</li>
          ))}
        </ul>
      </section>
    ) : null,
    faqs: guide.faqs.length ? (
      <section key="faqs" id="shopping-questions" className="shopping-guide-prose">
        <h2>{headings.faqs || `Questions about ${c.title.toLowerCase()}`}</h2>
        {guide.faqs.map((faq) => (
          <section key={faq.question}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </section>
        ))}
      </section>
    ) : null,
  };
  return (
    <main className="shopping-shell">
      <nav className="shopping-breadcrumb" aria-label="Breadcrumb">
        <Link href="/deals">Find a product</Link>
        <span>/</span>
        <span>{c.title}</span>
      </nav>
      <header className="shopping-hero">
        <h1>{c.heading}</h1>
        <p>{c.intro}</p>
      </header>
      <div className="shopping-layout">
        <DealAgent
          key={c.slug}
          initialCategory={{
            slug: c.slug,
            title: c.title,
            oldSlug: c.oldSlug,
            examples: c.examples,
          }}
        />
        <aside className="shopping-why">
          <span className="shopping-kicker">WHY WE CAN HELP</span>
          <h2>{headings.shortlist || c.title}</h2>
          <ul>
            {c.criteria.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <nav aria-label="Shortlist">
            {c.products.map((p) => (
              <a key={p.id} href={`#option-${p.id}`}>
                {p.name}
              </a>
            ))}
          </nav>
          <p>
            <Link href="/disclosure">Affiliate disclosure</Link>
          </p>
        </aside>
      </div>
      <article className="shopping-guide" aria-labelledby="category-guide-title">
        <header className="shopping-guide-intro">
          <h2 id="category-guide-title">{guide.heading || guide.title}</h2>
          <p className="shopping-guide-answer">{guide.answer}</p>
          {guide.overview && <p>{guide.overview}</p>}
        </header>
        {(guide.order || defaultOrder).map((name) => blocks[name])}
        <aside className="shopping-guide-cta" aria-label="Get a recommendation">
          <p>{guide.prompt}</p>
          <a href="#shopping-question">Ask the Deal Agent ↑</a>
        </aside>
        {guide.closing && (
          <div className="comparison-html" dangerouslySetInnerHTML={{ __html: guide.closing }} />
        )}
      </article>
      <section className="shopping-next">
        <ul>
          {guide.links.map(({ href, label }) => (
            <li key={href}>
              <Link href={href}>{label} →</Link>
            </li>
          ))}
        </ul>
        <div>
          <Link href="/deals">All shopping categories →</Link>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CollectionPage",
                name: guide.title,
                description: guide.description,
                url,
                dateModified: "2026-10-13",
                publisher: { "@type": "Organization", name: "BestPickZone" },
                mainEntity: {
                  "@type": "ItemList",
                  itemListOrder: "https://schema.org/ItemListUnordered",
                  numberOfItems: c.products.length,
                  itemListElement: c.products.map((product, index) => ({
                    "@type": "ListItem", position: index + 1,
                    name: product.name, url: `${url}#option-${product.id}`,
                  })),
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    name: "Find a product",
                    item: "https://bestpickzone.com/deals",
                  },
                  { name: c.title, item: url },
                ].map((v, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  ...v,
                })),
              },
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  );
}
