import type { FaqPair } from '@/components/seo/FaqJsonLd'

// Short answers and FAQs for pages close to page one in search (Dec 11, 2026 Search Console export).
export const pageFaqs: Record<string, { bestFor: string; faqs: FaqPair[] }> = {
  '/books/best-leadership-books': {
    bestFor: 'Best for: managers who want one book to discuss with their team.',
    faqs: [
      { question: 'What is the best leadership book to start with?', answer: 'Start with The Five Dysfunctions of a Team if your team avoids disagreement, Turn the Ship Around! if decisions bottleneck with you, or Leaders Eat Last if trust is the problem.' },
      { question: 'Which leadership book is best for a new manager?', answer: 'Turn the Ship Around! is practical for a new manager because it focuses on who makes which decisions. The Five Dysfunctions of a Team is short and easy to discuss with a team.' },
      { question: 'Is Good to Great still worth reading?', answer: 'Yes, as a study of patterns in selected companies, but read it as a retrospective comparison, not a recipe. Some companies it praised later struggled.' },
      { question: 'Are these leadership books good for a book club at work?', answer: 'The Five Dysfunctions of a Team works best for a group because it is a short fable with a simple model people can apply to their own team.' },
    ],
  },
  '/books/best-ww2-books': {
    bestFor: 'Best for: readers choosing between a WW2 novel, a biography and a memoir.',
    faqs: [
      { question: 'What is the best World War II novel?', answer: 'All the Light We Cannot See is our first pick for a novel. The Nightingale, The Book Thief and Catch-22 offer different tones, from family drama to satire.' },
      { question: 'What is the best WW2 nonfiction book for beginners?', answer: 'Unbroken reads like a novel and follows one life through the Pacific war. Band of Brothers follows one company through the European campaign.' },
      { question: 'Which WW2 books are written by people who were there?', answer: 'With the Old Breed is a Marine veteran’s memoir, Night is a Holocaust survivor’s testimony, and The Diary of a Young Girl was written by Anne Frank in hiding.' },
      { question: 'Which WW2 book is good for teenagers?', answer: 'The Book Thief and Code Name Verity are often read by teens. Check the content, since both deal with death and wartime violence.' },
    ],
  },
  '/tech/best-budget-monitors': {
    bestFor: 'Best for: a first upgrade from a laptop screen under about $300.',
    faqs: [
      { question: 'What is the best budget monitor for work and light gaming?', answer: 'A 27-inch 1440p screen like the LG 27GP850-B gives more space for documents and smooth motion for games. Check your computer can output 1440p first.' },
      { question: 'Is 1440p worth it over 1080p on a budget?', answer: 'At 27 inches, yes: text is sharper and you fit more on screen. At 24 inches, 1080p is fine and easier for older computers to drive.' },
      { question: 'Do I need DisplayPort or is HDMI enough?', answer: 'HDMI is enough for office work. For the highest refresh rates on many budget gaming monitors you need DisplayPort, so check both the monitor and your computer.' },
      { question: 'Can a laptop run a 165Hz monitor?', answer: 'Only if its port and graphics support that resolution and refresh rate. Check the laptop’s video output specs, not just the connector shape.' },
    ],
  },
  '/books/stephen-king-vs-dean-koontz': {
    bestFor: 'Best for: a reader picking a first King or Koontz novel.',
    faqs: [
      { question: 'Which is better, Stephen King or Dean Koontz?', answer: 'Neither is better overall. Start with King for slow-building supernatural dread, like The Shining, or Koontz for fast pursuit thrillers, like Watchers or Intensity.' },
      { question: 'What Stephen King book should I read first?', answer: 'The Shining is a good first King novel: one setting, one family and a clear supernatural threat.' },
      { question: 'What Dean Koontz book should I read first?', answer: 'Watchers if you want speculative suspense with a remarkable dog at its center, or Intensity if you want a human villain and nonstop tension.' },
      { question: 'Is Dean Koontz less scary than Stephen King?', answer: 'Often, but not always. Many Koontz novels end on hope, while King leans into dread. Intensity is one of Koontz’s most violent books.' },
    ],
  },
  '/wfh/purple-royal-seat-cushion-vs-cushion-lab': {
    bestFor: 'Best for: someone whose office chair seat feels too hard.',
    faqs: [
      { question: 'Is Purple Royal or Cushion Lab better?', answer: 'Purple Royal suits people who want to try its flexible grid on a hard seat; Cushion Lab suits people who prefer contoured memory foam. Check that either fits your chair seat.' },
      { question: 'Will a seat cushion change my desk height?', answer: 'Yes. A cushion raises you, so you may need to lower your chair or raise your desk and keyboard to keep your elbows at desk height.' },
      { question: 'Do seat cushions help back pain?', answer: 'We can’t say they treat pain. They change comfort and posture on a hard seat. For ongoing pain, talk to a doctor or physical therapist.' },
    ],
  },
  '/books/best-books-of-all-time': {
    bestFor: 'Best for: building a reading list of classics you will actually finish.',
    faqs: [
      { question: 'What is the best book of all time?', answer: 'There is no single answer, but To Kill a Mockingbird is one of the most widely read and recommended novels and a strong place to start.' },
      { question: 'Which classic should I read first?', answer: 'Pick a shorter classic with a clear story, like To Kill a Mockingbird, before longer ones like One Hundred Years of Solitude.' },
      { question: 'Are classics better as audiobooks?', answer: 'For some readers, yes. A good narrator helps with older language. Audible and Kindle editions are linked under each pick.' },
    ],
  },
}
