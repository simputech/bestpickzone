import type { FaqPair } from '@/components/seo/FaqJsonLd'

// Short answers and FAQs for pages close to page one in search (Dec 11, 2026 Search Console export).
export const pageFaqs: Record<string, { bestFor: string; faqs: FaqPair[] }> = {
  '/books/lord-of-the-rings-vs-harry-potter': {
    bestFor: 'Best for: deciding which big fantasy series to start first.',
    faqs: [
      { question: 'Should I read Harry Potter or The Lord of the Rings first?', answer: 'Start with Harry Potter if you want school life, friendships and a mystery each year. Start with The Lord of the Rings if you want a long journey through a world with deep history.' },
      { question: 'Should I read The Hobbit before The Lord of the Rings?', answer: 'It helps but is not required. The Hobbit is shorter and lighter, so it is a good test of whether you enjoy Tolkien before starting The Fellowship of the Ring.' },
      { question: 'How many books are in each series?', answer: 'The main Harry Potter series has seven novels. The Lord of the Rings is one story usually sold as three volumes: The Fellowship of the Ring, The Two Towers and The Return of the King.' },
      { question: 'Is Harry Potter and the Sorcerer’s Stone the same as the Philosopher’s Stone?', answer: 'Yes. Sorcerer’s Stone is the US title and Philosopher’s Stone is the UK title of the same first book.' },
    ],
  },
  '/wfh/fully-jarvis-vs-uplift-v2-standing-desk': {
    bestFor: 'Best for: buyers choosing a new Jarvis or checking a used UPLIFT V2.',
    faqs: [
      { question: 'Is the Fully Jarvis or UPLIFT V2 better?', answer: 'For a new desk, a configured Jarvis is easier to judge because its current height ranges are published. UPLIFT now sells the V3, so a V2 is mostly a used purchase to check by its frame and controller labels.' },
      { question: 'What height range does the Jarvis have?', answer: 'The Jarvis Bamboo configurator lists 2 Stage at 30 to 49.5 inches, 3 Stage at 25.75 to 51.25 inches and 3 Stage Low at 23 to 43.5 inches. Confirm the finished height of the top you pick.' },
      { question: 'Is a used UPLIFT V2 worth buying?', answer: 'Only after you identify the exact frame and controller from its labels and check its condition. A seller saying it is the same as the new model does not confirm parts or range.' },
    ],
  },
  '/home-kitchen/instant-pot-vs-ninja-foodi': {
    bestFor: 'Best for: choosing a pressure cooker, after checking the Ninja recall.',
    faqs: [
      { question: 'Is the Ninja Foodi pressure cooker recalled?', answer: 'Ninja Foodi OP300-series pressure cookers are covered by a CPSC recall dated May 1, 2025 because the pressure lid can open during use. Owners should stop pressure cooking and contact SharkNinja for a free replacement lid.' },
      { question: 'Should I buy an Instant Pot Duo or a Ninja Foodi?', answer: 'For pressure cooking, the Instant Pot Duo 6QT is the simpler choice. Consider a Foodi only once you know the exact model code and that it is not affected by the recall.' },
      { question: 'Does the Instant Pot Duo air fry?', answer: 'The standard Duo does not. Some Foodi models combine pressure cooking with air crisping, so check the exact model if you want both.' },
    ],
  },
  '/coffee/aeropress-original-vs-aeropress-premium': {
    bestFor: 'Best for: deciding whether the glass-and-metal Premium is worth it.',
    faqs: [
      { question: 'Is the AeroPress Premium better than the Original?', answer: 'It is built from glass and metal instead of plastic, but it uses the same press-and-brew method. We have no test showing it makes better coffee.' },
      { question: 'Which AeroPress is best for travel?', answer: 'The Original. It is plastic, light and easy to clean. The Premium uses borosilicate glass, so it needs more careful handling.' },
      { question: 'Which AeroPress should I buy first?', answer: 'The Original is the usual first brewer: it is cheaper, simpler to clean and easy to take anywhere.' },
    ],
  },
  '/coffee/baratza-virtuoso-plus-vs-fellow-ode-gen-2': {
    bestFor: 'Best for: choosing between a hopper grinder and a single-dose grinder.',
    faqs: [
      { question: 'Is the Fellow Ode Gen 2 better than the Baratza Virtuoso+?', answer: 'They suit different routines. The Virtuoso+ uses a 300 g hopper and a timer for the same coffee every day. The Ode Gen 2 grinds a weighed dose each time, which suits people who switch beans.' },
      { question: 'Can the Fellow Ode Gen 2 grind for espresso?', answer: 'No. Fellow says the Ode is not intended for espresso. For espresso, look at an espresso grinder such as the Baratza Encore ESP.' },
      { question: 'What burrs do they use?', answer: 'The Virtuoso+ has 40 mm conical steel burrs. The Ode Gen 2 has 64 mm flat steel Gen 2 Brew Burrs.' },
    ],
  },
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
