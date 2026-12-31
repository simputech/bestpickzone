import { withSeo } from '@/lib/seo-metadata'
import MembershipHubLinks from '@/components/article/MembershipHubLinks'
import { getBookPath } from '@/lib/books-data'
import type { Metadata } from 'next'
import { withArticleMetadataDefaults } from '@/lib/article-metadata';
import Link from 'next/link';
import { articlesData } from '@/lib/books-data';
import Breadcrumb from '@/components/ui/Breadcrumb';
import ItemListJsonLd from '@/components/seo/ItemListJsonLd';
import linkTitleData from '@/lib/article-link-titles.json';

const linkTitles = linkTitleData as Record<string, string>;

export const metadata: Metadata = withSeo(withArticleMetadataDefaults({
  title: 'Best Book Recommendations 2026',
  description:
    'Expert book recommendations across every genre — author spotlights, genre fiction, self-help, kids & YA, and curated reader lists. Find your next great read at BestPickZone.',
  alternates: { canonical: 'https://bestpickzone.com/books' },
}, {
  publishedTime: '2026-01-01T00:00:00Z',
  modifiedTime: '2026-10-03T00:00:00Z',
  category: 'books' }), "/books");

const categories = [
  { label: 'By Author', href: '/books/authors', description: 'Which book to start with, and which series you need to read in order.' },
  { label: 'Genre Fiction', href: '/books/genre-fiction', description: 'Mystery, fantasy, romance, horror, science fiction and historical novels.' },
  { label: 'Self-Help and Nonfiction', href: '/books/self-help', description: 'Help with habits, money, worry, work and family.' },
  { label: 'Kids and Young Adult', href: '/books/kids-and-ya', description: 'Sorted by age and by what the child already likes.' },
  { label: 'Reader Lists', href: '/books/reader-picks', description: 'For the beach, book clubs, gifts and more like a book you loved.' },
];

const chooser = [
  { want: 'I want a fantasy series that’s finished', book: 'Mistborn: The Final Empire', by: 'Brandon Sanderson', why: 'A crew of thieves tries to bring down an emperor. The first story wraps up in three books, and they’re all out.', href: '/books/best-fantasy-series-for-adults', guide: 'More finished fantasy series' },
  { want: 'I want a murder mystery that won’t give me nightmares', book: 'The Thursday Murder Club', by: 'Richard Osman', why: 'Four friends in a retirement village solve a killing over tea and cake.', href: '/books/best-cozy-mystery-books', guide: 'More cozy mysteries' },
  { want: 'I want a twist I won’t see coming', book: 'The Silent Patient', by: 'Alex Michaelides', why: 'A woman shoots her husband and never speaks again. Her therapist wants to know why.', href: '/books/best-psychological-thrillers', guide: 'More psychological thrillers' },
  { want: 'I want to laugh, with a love story', book: 'People We Meet on Vacation', by: 'Emily Henry', why: 'Two old friends take a trip together every summer, until one goes wrong.', href: '/books/best-romantic-comedy-books', guide: 'More romantic comedies' },
  { want: 'I had a bad week and want something kind', book: 'Remarkably Bright Creatures', by: 'Shelby Van Pelt', why: 'A widow who cleans an aquarium makes friends with an octopus. Parts of it are sad.', href: '/books/best-feel-good-books', guide: 'More feel-good novels' },
  { want: 'I need a pick for my book club', book: 'Lessons in Chemistry', by: 'Bonnie Garmus', why: 'A chemist in the 1960s ends up hosting a cooking show. You’ll have plenty to argue about.', href: '/books/best-book-club-books', guide: 'More book club books' },
  { want: 'I haven’t finished a book in years', book: 'The Martian', by: 'Andy Weir', why: 'An astronaut is stuck on Mars and has to fix one problem after another. It’s hard to put down.', href: '/books/reader-picks/best-books-for-people-who-dont-like-reading', guide: 'More books for people who don’t like reading' },
  { want: 'I want to read a classic without suffering', book: 'Of Mice and Men', by: 'John Steinbeck', why: 'Two ranch hands dream of owning a farm. It’s short and the language is plain. It’s also very sad.', href: '/books/best-classic-novels', guide: 'More easy classics' },
  { want: 'I’d rather listen', book: 'Project Hail Mary', by: 'Andy Weir', why: 'A man wakes up alone on a spaceship and can’t remember why. Ray Porter reads the audiobook.', href: '/books/best-audiobooks-on-audible', guide: 'More audiobooks' },
  { want: 'Someone I love died', book: 'The Year of Magical Thinking', by: 'Joan Didion', why: 'She wrote it about the year after her husband died. It doesn’t give advice.', href: '/books/best-books-about-grief', guide: 'More books about grief' },
  { want: 'My kid hates reading', book: 'Dog Man', by: 'Dav Pilkey', why: 'It’s a full-color comic about a police officer who is part dog, so there’s no wall of text.', href: '/books/best-books-for-reluctant-readers', guide: 'More for reluctant readers' },
  { want: 'We finished Harry Potter. Now what?', book: 'The Lightning Thief', by: 'Rick Riordan', why: 'A boy learns his father is a Greek god. It has a hidden world, two loyal friends and lots of jokes.', href: '/books/best-books-if-you-loved-harry-potter', guide: 'More series after Harry Potter' },
];

const lengths = [
  { text: 'One flight or one evening: look for about 100 pages.', href: '/books/best-short-classic-books-for-a-flight', guide: 'Short classics for a flight' },
  { text: 'A rainy afternoon: about 200 pages.', href: '/books/best-one-sitting-reads', guide: 'Books to read in one sitting' },
  { text: 'A week at the beach: 350 to 500 pages.', href: '/books/best-beach-reads', guide: 'Beach reads' },
  { text: 'A month of bedtimes: go as long as you like.', href: '/books/best-sci-fi-doorstoppers-epic-space-opera', guide: 'Long science fiction' },
];

const groups = [
  {
    title: 'Buying for a child or teen',
    text: 'Go by what they already like. The age on the cover is only a rough guide.',
    links: [
      ['/books/best-bedtime-books-for-toddlers', 'Bedtime books for toddlers'],
      ['/books/best-books-for-boys-ages-8-12', 'Ages 8 to 12: facts, jokes, survival, sport'],
      ['/books/best-books-for-girls-ages-8-12', 'Ages 8 to 12: girls in the lead'],
      ['/books/best-fantasy-books-for-teens', 'Fantasy for teens'],
    ],
  },
  {
    title: 'More like the one you loved',
    text: 'Books that feel like an old favorite.',
    links: [
      ['/books/books-like-dune-hard-sci-fi', 'After Dune'],
      ['/books/reader-picks/best-books-like-da-vinci-code', 'After The Da Vinci Code'],
      ['/books/books-like-project-hail-mary', 'After Project Hail Mary'],
      ['/books/books-like-verity-psychological-thrillers', 'After Verity'],
    ],
  },
  {
    title: 'Torn between two writers',
    text: 'Which one to read first, and who each one is for.',
    links: [
      ['/books/lord-of-the-rings-vs-harry-potter', 'Lord of the Rings or Harry Potter'],
      ['/books/stephen-king-vs-dean-koontz', 'Stephen King or Dean Koontz'],
      ['/books/agatha-christie-vs-arthur-conan-doyle', 'Agatha Christie or Arthur Conan Doyle'],
      ['/books/hemingway-vs-fitzgerald', 'Hemingway or Fitzgerald'],
      ['/books/daring-greatly-vs-the-gifts-of-imperfection', 'Daring Greatly or The Gifts of Imperfection'],
    ],
  },
  {
    title: 'True stories and real problems',
    text: 'For when a novel isn’t what you need.',
    links: [
      ['/books/authors/best-patrick-radden-keefe-books', 'Patrick Radden Keefe’s true crime and history'],
      ['/books/best-books-on-habits-and-productivity', 'Habits and getting things done'],
      ['/books/best-personal-finance-books', 'Personal finance'],
      ['/books/best-books-on-psychology', 'Psychology'],
      ['/books/best-books-about-anxiety-and-mental-health', 'Anxiety and mental health'],
    ],
  },
  {
    title: 'Studying for a test',
    text: 'Check that the book matches the year you’ll take the test.',
    links: [
      ['/books/best-digital-sat-prep-books', 'Digital SAT prep books'],
      ['/books/best-ap-prep-books', 'AP prep books by subject'],
    ],
  },
  {
    title: 'Can’t decide at all',
    text: 'Try one of these lists.',
    links: [
      ['/books/best-books-of-all-time', 'Best books of all time'],
      ['/books/best-self-help-books', 'Self-help books'],
      ['/books/genre-fiction/best-legal-thriller-books', 'Legal thrillers'],
    ],
  },
];

const breadcrumbItems = [{ label: 'Home', href: '/' }, { label: 'Books' }];

export default function BooksHubPage() {
  const authorArticles = articlesData.filter((a) => a.category === 'author');
  const genreArticles = articlesData.filter((a) => a.category === 'genre');
  const selfHelpArticles = articlesData.filter((a) => a.category === 'self-help');
  const kidsArticles = articlesData.filter((a) => a.category === 'kids-ya');
  const readerArticles = articlesData.filter((a) => a.category === 'reader-intent');

  const allCategories = [
    { key: 'author', label: 'By Author', href: '/books/authors', articles: authorArticles },
    { key: 'genre', label: 'Genre Fiction', href: '/books/genre-fiction', articles: genreArticles },
    { key: 'self-help', label: 'Self-Help and Nonfiction', href: '/books/self-help', articles: selfHelpArticles },
    { key: 'kids-ya', label: 'Kids and Young Adult', href: '/books/kids-and-ya', articles: kidsArticles },
    { key: 'reader-intent', label: 'Reader Lists', href: '/books/reader-picks', articles: readerArticles },
  ];

  const booksHubSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'What book should I read next?',
    description: 'Say what you’re in the mood for and get one book to start with.',
    url: 'https://bestpickzone.com/books',
    publisher: { '@type': 'Organization', name: 'BestPickZone' },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(booksHubSchema) }}
      />

      <main className="max-w-5xl mx-auto px-4 py-10">
        <Breadcrumb items={breadcrumbItems} />
        <ItemListJsonLd
          name="Book Recommendation Categories"
          items={categories.map((category) => ({ name: category.label, path: category.href }))}
        />

        <header className="mb-10">
          <h1 className="mb-4 text-4xl font-extrabold text-gray-900">What Book Should You Read Next?</h1>
          <p className="text-lg text-gray-700 leading-relaxed max-w-2xl">
            Find the line that sounds like you. We&rsquo;ll give you one book to start with, and a link to more like it. If
            nothing fits, try The Martian. It&rsquo;s funny, it moves fast and you don&rsquo;t have to like science fiction.
          </p>
        </header>

        <section className="mb-14" aria-labelledby="chooser-heading">
          <h2 id="chooser-heading" className="mb-4 text-2xl font-bold text-gray-900">What are you in the mood for?</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {chooser.map((row) => (
              <li key={row.href} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h3 className="mb-2 text-lg font-bold text-gray-900">{row.want}</h3>
                <p className="mb-3 text-gray-700">Start with <em>{row.book}</em> by {row.by}. {row.why}</p>
                <Link href={row.href} className="font-semibold text-blue-700 underline">{row.guide}</Link>
              </li>
            ))}
          </ul>
        </section>

<section id="length" className="mb-14 scroll-mt-28" aria-labelledby="length-heading">
          <h2 id="length-heading" className="mb-4 text-2xl font-bold text-gray-900">How much time do you have?</h2>
          <p className="mb-4 max-w-3xl text-gray-700">
            Most people get through about 50 pages of a novel in an hour. Check the page count before you buy, then pick
            something you can finish.
          </p>
          <ul className="list-disc space-y-2 pl-6 text-gray-700">
            {lengths.map((row) => (
              <li key={row.href}>
                {row.text}{' '}
                <Link href={row.href} className="font-semibold text-blue-700 underline">{row.guide}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-14" aria-labelledby="group-heading">
          <h2 id="group-heading" className="mb-5 text-2xl font-bold text-gray-900">More ways to pick</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {groups.map((group) => (
              <div key={group.title} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h3 className="mb-2 text-lg font-bold text-gray-900">{group.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-600">{group.text}</p>
                <ul className="space-y-2">
                  {group.links.map(([href, label]) => (
                    <li key={href}>
                      <Link href={href} className="text-sm font-medium text-blue-700 hover:underline">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14" aria-labelledby="shelf-heading">
          <h2 id="shelf-heading" className="mb-5 text-2xl font-bold text-gray-900">Browse by type</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="card-hover flex flex-col gap-2 rounded-xl border border-gray-200 bg-white p-5 no-underline shadow-sm"
              >
                <h3 className="text-lg font-bold text-gray-900">{cat.label}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{cat.description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* All Articles by Category */}
        {allCategories.map((cat) => (
          <section key={cat.key} className="mb-12">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-2xl font-bold text-gray-900">{cat.label}</h2>
              <Link
                href={cat.href}
                className="text-sm font-semibold text-blue-600 hover:underline"
              >
                View all →
              </Link>
            </div>
            <ul className="grid md:grid-cols-2 gap-2">
              {cat.articles.map((article) => (
                <li key={article.slug}>
                  <Link
                    href={getBookPath(article.slug)}
                    className="text-gray-800 hover:text-blue-600 hover:underline text-sm font-medium leading-relaxed block py-1"
                  >
                    {linkTitles[getBookPath(article.slug)] ?? article.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      <MembershipHubLinks audience="books" />
      </main>
    </>
  );
}
