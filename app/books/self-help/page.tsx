import { withSeo } from '@/lib/seo-metadata'
import { getBookPath } from '@/lib/books-data'
import type { Metadata } from 'next'
import { withArticleMetadataDefaults } from '@/lib/article-metadata';
import Link from 'next/link';
import { getArticlesByCategory } from '@/lib/books-data';
import Breadcrumb from '@/components/ui/Breadcrumb';
import ItemListJsonLd from '@/components/seo/ItemListJsonLd'
import linkTitleData from '@/lib/article-link-titles.json'

const linkTitles = linkTitleData as Record<string, string>

export const metadata: Metadata = withSeo(withArticleMetadataDefaults({
  title: 'Best Self-Help & Non-Fiction Books 2026',
  description:
    'The best self-help and non-fiction books on habits, leadership, personal finance, mindfulness, psychology, biographies, and more. Honest picks that actually deliver.',
  alternates: { canonical: 'https://bestpickzone.com/books/self-help' },
}, {
  publishedTime: '2026-01-01T00:00:00Z',
  modifiedTime: '2026-10-03T00:00:00Z',
  category: 'self-help' }), "/books/self-help");

const breadcrumbItems = [
  { label: 'Home', href: '/' },
  { label: 'Books', href: '/books' },
  { label: 'Self-Help and Nonfiction' },
];

export default function SelfHelpHubPage() {
  const articles = getArticlesByCategory('self-help');
  const problems = [
    { problem: 'I start habits and drop them', book: 'Atomic Habits', by: 'James Clear', first: 'It has you change one small thing at a time, starting with what’s lying around your house.', href: '/books/best-books-on-habits-and-productivity', guide: 'More on habits' },
    { problem: 'I keep putting off the thing I want to make', book: 'The War of Art', by: 'Steven Pressfield', first: 'Very short chapters that tell you to sit down and do the work. It’s blunt.', href: '/books/best-books-on-creativity', guide: 'More on creativity' },
    { problem: 'I can’t stop worrying', book: 'The Anxiety and Worry Workbook', by: 'David A. Clark and Aaron T. Beck', first: 'You fill in worksheets, so you need a pen and some quiet time.', href: '/books/best-books-for-anxiety', guide: 'More on anxiety' },
    { problem: 'We keep having the same fight', book: 'Hold Me Tight', by: 'Sue Johnson', first: 'It helps couples see the pattern under the fight. It works best if you both read it.', href: '/books/best-books-on-relationships', guide: 'More on relationships' },
    { problem: 'I have debt and no plan', book: 'The Total Money Makeover', by: 'Dave Ramsey', first: 'It gives you strict steps in a set order. Good if you want to be told what to do.', href: '/books/best-personal-finance-books', guide: 'More on money' },
    { problem: 'I just got my first paycheck', book: 'I Will Teach You to Be Rich', by: 'Ramit Sethi', first: 'A six-week to-do list for your bank accounts, credit cards and savings.', href: '/books/self-help/best-personal-finance-books-young-adults', guide: 'More on money for young adults' },
    { problem: 'Nothing I do feels good enough', book: 'The Gifts of Imperfection', by: 'Brené Brown', first: 'It’s about letting go of what other people think. Short and warm.', href: '/books/daring-greatly-vs-the-gifts-of-imperfection', guide: 'This one or Daring Greatly?' },
    { problem: 'My team waits for me to decide everything', book: 'Turn the Ship Around!', by: 'L. David Marquet', first: 'A submarine captain tells how he got his crew to make the calls.', href: '/books/best-leadership-books', guide: 'More on leading people' },
    { problem: 'My child won’t listen', book: 'How to Talk So Kids Will Listen & Listen So Kids Will Talk', by: 'Adele Faber and Elaine Mazlish', first: 'It shows you what to say instead, with cartoons. You can try a line tonight.', href: '/books/best-books-on-parenting', guide: 'More on parenting' },
    { problem: 'Being around people wears me out', book: 'Quiet', by: 'Susan Cain', first: 'It explains introverts and why there’s nothing wrong with being one.', href: '/books/best-books-for-introverts', guide: 'More for introverts' },
    { problem: 'I want to drink less', book: 'This Naked Mind', by: 'Annie Grace', first: 'It questions what you think alcohol does for you. If you drink every day, talk to a doctor before you stop.', href: '/books/best-books-about-addiction-and-recovery', guide: 'More on addiction and recovery' },
    { problem: 'I’ve lost my sense of purpose', book: 'Man’s Search for Meaning', by: 'Viktor E. Frankl', first: 'A psychiatrist writes about surviving the Nazi camps and what kept people going. It’s heavy, and it’s short.', href: '/books/best-self-help-books', guide: 'More self-help books' },
  ];
  const special = [
    { href: '/books/best-mark-manson-books', title: 'Mark Manson: what to read first', text: 'Which of his books covers priorities, hope or dating.' },
    { href: '/books/self-help/best-james-clear-books', title: 'What to read after Atomic Habits', text: 'For readers who finished it and want the next step.' },
    { href: '/books/self-help/best-book-to-learn-scrum', title: 'Learning Scrum', text: 'A way of running team projects. Start with the free official guide.' },
    { href: '/books/self-help/best-comptia-security-plus-books-2026', title: 'CompTIA Security+ study books', text: 'For the computer security exam. Match the exam code on the cover.' },
    { href: '/books/self-help/best-self-help-books-2026', title: 'Self-help picks by goal', text: 'Another list, sorted by what you want to change.' },
    { href: '/books/best-inspirational-books', title: 'Stories of people who kept going', text: 'For when you don’t want advice.' },
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Which self-help book should you read?',
    description: 'Twelve common problems, one book to start with for each, and guides to the alternatives.',
    url: 'https://bestpickzone.com/books/self-help',
    publisher: { '@type': 'Organization', name: 'BestPickZone' },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <main className="max-w-4xl mx-auto px-4 py-10">
        <Breadcrumb items={breadcrumbItems} />
        <ItemListJsonLd
          name="Self-Help & Non-Fiction Book Guides"
          items={articles.map((article) => ({ name: article.title, path: getBookPath(article.slug) }))}
        />

        <header className="mb-10">
          <h1 className="mb-4 text-4xl font-extrabold text-gray-900">Which Self-Help Book Should You Read?</h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            Start with the thing that&rsquo;s bugging you most. Find it below and read that one book. If you can&rsquo;t pick,
            go with Atomic Habits, because small habits touch almost everything else here. Try what it says before you buy
            another one.
          </p>
        </header>

        <section className="mb-12" aria-labelledby="problem-heading">
          <h2 id="problem-heading" className="mb-4 text-2xl font-bold text-gray-900">What do you want help with?</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {problems.map((row) => (
              <li key={row.href} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h3 className="mb-2 text-lg font-bold text-gray-900">{row.problem}</h3>
                <p className="mb-3 text-gray-700">Start with <em>{row.book}</em> by {row.by}. {row.first}</p>
                <Link href={row.href} className="font-semibold text-blue-700 underline">{row.guide}</Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-gray-700">
            A book isn&rsquo;t a doctor. If worry, sadness or drinking is getting in the way of your sleep, your work or your
            family, talk to a doctor or a therapist. If you&rsquo;re in crisis in the US, call or text{' '}
            <a href="https://988lifeline.org/" className="font-semibold text-blue-700 underline">988</a> any time, day or night.
          </p>
        </section>

<section className="mb-12 text-gray-700" aria-labelledby="kind-heading">
          <h2 id="kind-heading" className="mb-4 text-2xl font-bold text-gray-900">If the last one didn’t help</h2>
          <p className="mb-4">
            You may have bought the wrong kind. Some of these books want you to do homework and some only want you to read.
          </p>
          <ul className="list-disc space-y-3 pl-6">
            <li>
              <strong>Want exercises?</strong> Get a workbook, like The Anxiety and Worry Workbook. Skip it if you know
              you&rsquo;ll never pick up the pen.
            </li>
            <li>
              <strong>Want to be told what to do?</strong> Get a book with steps, like The Total Money Makeover. The steps are
              the same for everybody, so it may not fit if your situation is unusual.
            </li>
            <li>
              <strong>Want to understand yourself better?</strong> Quiet is a good one. It won&rsquo;t give you much to do on Monday.
            </li>
            <li>
              <strong>Want to feel less alone?</strong> Read someone&rsquo;s true story. Beautiful Boy is a father writing about
              his son&rsquo;s addiction.
            </li>
          </ul>
        </section>

        <section className="mb-12" aria-labelledby="special-heading">
          <h2 id="special-heading" className="mb-5 text-2xl font-bold text-gray-900">Looking for something specific?</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {special.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl border border-gray-200 bg-white p-5 no-underline shadow-sm transition hover:shadow-md"
              >
                <h3 className="mb-2 text-lg font-bold text-gray-900">{item.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{item.text}</p>
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="all-heading">
          <h2 id="all-heading" className="mb-4 text-2xl font-bold text-gray-900">Every self-help and nonfiction guide</h2>
          <ul className="grid gap-x-6 md:grid-cols-2">
            {articles.map((article) => (
              <li key={article.slug} className="border-b border-gray-100">
                <Link href={getBookPath(article.slug)} className="block py-3 font-medium text-gray-800 hover:text-blue-700 hover:underline">
                  {linkTitles[getBookPath(article.slug)] ?? article.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 pt-6 border-t border-gray-200">
          <Link href="/books" className="text-blue-600 hover:underline text-sm font-medium">
            ← Back to All Books
          </Link>
        </div>
      </main>
    </>
  );
}
