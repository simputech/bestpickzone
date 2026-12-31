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
  // One starting book per problem. The books come from the linked guides.
  const groups = [
    {
      heading: 'Work and time',
      cards: [
        { problem: 'I say yes to everything', book: 'Essentialism', by: 'Greg McKeown', first: 'It’s about picking the few things that matter and turning down the rest. It’s harder to use if your boss picks your work for you.', href: '/books/best-books-on-habits-and-productivity', guide: 'Books on habits and getting things done' },
        { problem: 'I keep putting off the thing I want to make', book: 'The War of Art', by: 'Steven Pressfield', first: 'Very short, blunt chapters that tell you to sit down and start. Skip it if you want gentle.', href: '/books/best-books-on-creativity', guide: 'Books on creativity' },
        { problem: 'My team waits for me to decide everything', book: 'Turn the Ship Around!', by: 'L. David Marquet', first: 'A submarine captain tells how he got his crew to make the calls. You’ll need to be the boss to use it.', href: '/books/best-leadership-books', guide: 'Books on leading people' },
      ],
    },
    {
      heading: 'What’s going on in your head',
      cards: [
        { problem: 'I can’t stop worrying', book: 'The Anxiety and Worry Workbook', by: 'David A. Clark and Aaron T. Beck', first: 'You fill in worksheets, so you need a pen and some quiet time.', href: '/books/best-books-for-anxiety', guide: 'Books for anxiety' },
        { problem: 'I’ve been down and I want something to do about it', book: 'Mind Over Mood', by: 'Dennis Greenberger and Christine Padesky', first: 'Another workbook. You write down what you were thinking when your mood dropped, then check if it holds up.', href: '/books/best-books-about-anxiety-and-mental-health', guide: 'Books about mental health' },
        { problem: 'Nothing I do feels good enough', book: 'The Gifts of Imperfection', by: 'Brené Brown', first: 'Short and warm, about caring less what other people think. It won’t give you a plan.', href: '/books/best-brene-brown-books', guide: 'Try an idea from each Brené Brown book' },
        { problem: 'Small things ruin my whole day', book: 'Meditations', by: 'Marcus Aurelius', first: 'A Roman emperor’s notes to himself about staying calm. Get the Gregory Hays version, which is in plain English.', href: '/books/best-books-on-stoicism', guide: 'Books on Stoicism' },
        { problem: 'Being around people wears me out', book: 'Quiet', by: 'Susan Cain', first: 'It explains introverts and why there’s nothing wrong with being one. It’s more explaining than advice.', href: '/books/best-books-for-introverts', guide: 'Books for introverts' },
        { problem: 'I want to drink less', book: 'This Naked Mind', by: 'Annie Grace', first: 'It questions what you think alcohol does for you. If you drink every day, talk to a doctor before you stop.', href: '/books/best-books-about-addiction-and-recovery', guide: 'Books about addiction and recovery' },
      ],
    },
    {
      heading: 'Family and loss',
      cards: [
        { problem: 'We keep having the same fight', book: 'Hold Me Tight', by: 'Sue Johnson', first: 'It helps couples see the pattern under the fight. It works best if you both read it.', href: '/books/best-books-on-relationships', guide: 'Books on relationships' },
        { problem: 'My child won’t listen', book: 'How to Talk So Kids Will Listen & Listen So Kids Will Talk', by: 'Adele Faber and Elaine Mazlish', first: 'It shows you what to say instead, with cartoons. You can try a line tonight.', href: '/books/best-books-on-parenting', guide: 'Books on parenting' },
        { problem: 'We have a new baby and everybody has an opinion', book: 'Cribsheet', by: 'Emily Oster', first: 'An economist goes through what the research says on feeding, sleep and going back to work, then leaves the choice to you.', href: '/books/best-books-for-new-moms', guide: 'Books for new moms' },
        { problem: 'Somebody I love died', book: 'The Year of Magical Thinking', by: 'Joan Didion', first: 'She wrote it the year after her husband died. It’s company, not advice.', href: '/books/best-books-about-grief', guide: 'Books about grief' },
      ],
    },
    {
      heading: 'Money',
      cards: [
        { problem: 'I have debt and no plan', book: 'The Total Money Makeover', by: 'Dave Ramsey', first: 'Strict steps in a set order. Good if you want to be told what to do.', href: '/books/best-personal-finance-books', guide: 'Books on personal finance' },
        { problem: 'I just got my first real paycheck', book: 'I Will Teach You to Be Rich', by: 'Ramit Sethi', first: 'A six-week to-do list for your bank accounts, credit cards and savings.', href: '/books/self-help/best-personal-finance-books-young-adults', guide: 'Money books for young adults' },
        { problem: 'I saved for years and I’m scared to spend it', book: 'Die With Zero', by: 'Bill Perkins', first: 'It argues for using your money while you’re healthy enough to enjoy it. Not for you if you still owe on credit cards.', href: '/books/best-books-about-money-and-wealth', guide: 'Money books that disagree with each other' },
      ],
    },
  ];
  const special = [
    { href: '/books/best-mark-manson-books', title: 'Mark Manson: what to read first', text: 'Which of his books covers priorities, hope or dating.' },
    { href: '/books/self-help/best-james-clear-books', title: 'What to read after Atomic Habits', text: 'For when you’ve finished it and want the next step.' },
    { href: '/books/self-help/best-book-to-learn-scrum', title: 'Learning Scrum', text: 'A way of running team projects. Start with the free official guide.' },
    { href: '/books/self-help/best-comptia-security-plus-books-2026', title: 'CompTIA Security+ study books', text: 'For the computer security exam. Match the exam code on the cover.' },
    { href: '/books/self-help/best-self-help-books-2026', title: 'Newer self-help books', text: 'The Let Them Theory, Slow Productivity and the Atomic Habits workbook.' },
    { href: '/books/best-inspirational-books', title: 'Stories of people who kept going', text: 'For when you don’t want advice.' },
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Which self-help book should you read?',
    description: 'Sixteen common problems, one book to start with for each, and guides to the alternatives.',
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
            Read the one about the problem that&rsquo;s bugging you most this week. Find it below and you&rsquo;ll get one book,
            what it&rsquo;s like to use and a link to our guide if that one isn&rsquo;t right. If nothing&rsquo;s really wrong and
            you just want a good first self-help book, go to our{' '}
            <Link href="/books/best-self-help-books" className="font-semibold text-blue-700 underline">short list of self-help books to start with</Link>.
          </p>
        </header>

        <section className="mb-12" aria-labelledby="problem-heading">
          <h2 id="problem-heading" className="mb-4 text-2xl font-bold text-gray-900">Which of these sounds like you?</h2>
          {groups.map((group) => (
            <div key={group.heading} className="mb-8">
              <h3 className="mb-3 text-xl font-bold text-gray-900">{group.heading}</h3>
              <ul className="grid gap-4 md:grid-cols-2">
                {group.cards.map((row) => (
                  <li key={row.href} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <h4 className="mb-2 text-lg font-bold text-gray-900">{row.problem}</h4>
                    <p className="mb-3 text-gray-700">Read <em>{row.book}</em> by {row.by}. {row.first}</p>
                    <Link href={row.href} className="font-semibold text-blue-700 underline">{row.guide}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="mt-6 text-gray-700">
            A book isn&rsquo;t a doctor. If worry, sadness or drinking is getting in the way of your sleep, your work or your
            family, talk to a doctor or a therapist. If you&rsquo;re in crisis in the US, call or text{' '}
            <a href="https://988lifeline.org/" className="font-semibold text-blue-700 underline">988</a> any time, day or night.
          </p>
        </section>

        <section className="mb-12 text-gray-700" aria-labelledby="kind-heading">
          <h2 id="kind-heading" className="mb-4 text-2xl font-bold text-gray-900">Match the book to how you&rsquo;ll use it</h2>
          <p className="mb-4">
            If the last self-help book you bought did nothing for you, it may have been the wrong kind. A few of these give you
            homework. If you know you&rsquo;ll never pick up the pen, a workbook like Mind Over Mood will sit on the nightstand,
            and you&rsquo;d do better with Quiet or The War of Art, which only ask you to read.
          </p>
          <p className="mb-4">
            Some people want orders. The Total Money Makeover gives everybody the same steps, so there&rsquo;s nothing to figure
            out, but it can feel like a bad fit if your income jumps around. Others can&rsquo;t stand being told what to do. For
            them a true story often works better, like The Year of Magical Thinking.
          </p>
          <p>
            Try the library first. Workbooks are the exception, since you&rsquo;ll want to write in them. Then use one idea from
            the book for two weeks before you go looking for the next one.
          </p>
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
