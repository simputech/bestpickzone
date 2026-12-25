import type { FaqPair } from '@/components/seo/FaqJsonLd'

// Short answers and FAQs for pages close to page one in search (Dec 11, 2026 Search Console export).
export const pageFaqs: Record<string, { bestFor: string; faqs: FaqPair[] }> = {
  '/books/ap-human-geography-prep-books-barrons-vs-princeton-review': {
    bestFor: "Best for: AP Human Geography students choosing one review book.",
    faqs: [
      { question: "What is the best AP Human Geography prep book?", answer: "Barron's AP Human Geography Premium 2027 for a shorter book (348 pages) with a diagnostic test. Princeton Review's 18th Edition for a longer review (480 pages). Both have six practice tests." },
      { question: "Which APHG edition is for the May 2027 exam?", answer: "Princeton Review's 18th Edition (August 4, 2026) and Barron's AP Human Geography Premium 2027." },
      { question: "Is AP Human Geography hard?", answer: "It is often taken as a first AP course. Most of the work is learning the models and vocabulary and applying them to examples." },
      { question: "How many practice tests are in Princeton Review AP Human Geography Premium Prep?", answer: "Six: two in the book and four online." },
    ],
  },
  '/books/ap-english-literature-prep-books-barrons-vs-princeton-review': {
    bestFor: "Best for: AP English Literature students who want more essay practice.",
    faqs: [
      { question: "What is the best AP English Literature prep book?", answer: "Barron's AP English Literature and Composition Premium 2027. It has eight practice tests to Princeton Review's six, is shorter (312 pages to 368) and lists for $3 less." },
      { question: "What essays are on the AP English Literature exam?", answer: "Three: poetry analysis, prose fiction analysis and a literary argument about a work you choose." },
      { question: "Which books should I prepare for the AP Lit open question?", answer: "Choose two or three novels or plays of literary merit that you know well, often ones read in class, so you can adapt one to any prompt." },
      { question: "Is AP Lit or AP Lang harder?", answer: "They test different skills. AP Lit focuses on fiction and poetry; AP Lang focuses on nonfiction and argument." },
    ],
  },
  '/books/ap-world-history-prep-books-barrons-vs-princeton-review': {
    bestFor: "Best for: AP World History students who want one review book before May.",
    faqs: [
      { question: "What is the best AP World History prep book?", answer: "Barron's AP World History: Modern Premium 2027, because its publisher says it already matches the May 2027 short-answer and long essay changes. Princeton Review's 8th Edition has one more practice test and posts its updated questions online." },
      { question: "What period does AP World History: Modern cover?", answer: "From about 1200 CE to the present." },
      { question: "How many practice tests are in Barron's AP World History Premium 2027?", answer: "Five: two in the book and three online." },
      { question: "Which edition is for the May 2027 exam?", answer: "Princeton Review's 8th Edition (August 4, 2026) and Barron's 2027 edition. Princeton Review's 9th Edition is listed for August 2027." },
    ],
  },
  '/books/ap-statistics-prep-books-barrons-vs-princeton-review': {
    bestFor: "Best for: AP Statistics students who want lots of practice tests.",
    faqs: [
      { question: "What is the best AP Statistics prep book?", answer: "Barron's AP Statistics Premium 2027. It has nine practice tests and is updated for the new May 2027 exam. Princeton Review's 22nd Edition is updated too, with five tests." },
      { question: "Which AP Statistics edition is for May 2027?", answer: "Princeton Review's 22nd Edition (September 8, 2026) and Barron's AP Statistics Premium 2027." },
      { question: "Can I use an old AP Statistics prep book?", answer: "No, not for May 2027. The exam went from nine units to five, has 42 multiple-choice questions and four free-response questions, and is fully digital. An old book teaches topics that are gone." },
      { question: "Can I use a calculator on AP Statistics?", answer: "Yes. A graphing calculator is allowed, and the Bluebook app has a Desmos calculator built in." },
    ],
  },
  '/books/ap-us-government-prep-books-barrons-vs-princeton-review': {
    bestFor: "Best for: AP U.S. Government students choosing one review book.",
    faqs: [
      { question: "What is the best AP Gov prep book?", answer: "Barron's AP U.S. Government and Politics Premium 2027. Its publisher says it covers the four documents added for 2026-27. Princeton Review's 25th Edition also has six tests, but its page doesn't mention them." },
      { question: "Which AP Gov edition is for the May 2027 exam?", answer: "Princeton Review's 25th Edition (August 4, 2026) and Barron's 2027 edition. Princeton Review's 26th Edition is listed for August 2027." },
      { question: "Do I need to memorize Supreme Court cases for AP Gov?", answer: "You need to know the required cases and documents well enough to compare and use them. Four documents are new for 2026-27: the Emancipation Proclamation, the Gettysburg Address, Federalist No. 39 and principles from The Wealth of Nations." },
      { question: "How many practice tests are in Princeton Review AP Gov Premium Prep?", answer: "Six: three in the book and three online." },
    ],
  },
  '/books/ap-calculus-prep-books-barrons-vs-princeton-review': {
    bestFor: "Best for: AP Calculus AB or BC students choosing one review book.",
    faqs: [
      { question: "Which AP Calculus prep book is best?", answer: "Barron's AP Calculus Premium 2027 for most students, because it covers AB and BC, has twelve tests and matches the new 2027 timing. Princeton Review AP Calculus AB Premium Prep, 13th Edition is a longer book about AB alone." },
      { question: "Does Barron's AP Calculus cover both AB and BC?", answer: "Yes. The 2027 edition has six AB-style and six BC-style full-length tests, half in the book and half online." },
      { question: "Which Princeton Review AP Calculus edition is for the 2027 exam?", answer: "The 13th Editions of AP Calculus AB Premium Prep and AP Calculus BC Premium Prep, both published August 4, 2026. BC has its own book." },
      { question: "Is the AP Calculus exam digital?", answer: "Partly. You answer multiple choice in the Bluebook app and write free-response answers by hand. For May 2027 the multiple-choice section drops from 45 questions to 42." },
    ],
  },
  '/books/apush-prep-books-barrons-vs-princeton-review': {
    bestFor: "Best for: APUSH students who want one review book before May.",
    faqs: [
      { question: "What is the best APUSH prep book for 2027?", answer: "Barron's AP U.S. History Premium 2027, because its publisher says it already matches the May 2027 short-answer and long essay changes. Princeton Review's 26th Edition has one more practice test and posts its updated questions online." },
      { question: "How many practice tests are in Barron's AP U.S. History Premium 2027?", answer: "Five: two in the book and three online." },
      { question: "Do I need a prep book for APUSH?", answer: "Not always. AP Classroom and past free-response questions on AP Central are free. A book helps when you need a full content review or more full-length practice tests." },
      { question: "When should I start studying for the APUSH exam?", answer: "Start reviewing in early spring so you can take two or three full practice tests and several timed essays before the May exam." },
    ],
  },
  '/books/ap-biology-prep-books-barrons-vs-princeton-review': {
    bestFor: "Best for: AP Biology students choosing a review book for May 2027.",
    faqs: [
      { question: "What is the best AP Biology prep book?", answer: "Princeton Review AP Biology Premium Prep, 29th Edition if you want three of the six tests on paper. Barron's AP Biology Premium 2027 if you want free-response practice in every chapter. Both are 432 pages." },
      { question: "Which edition is for the May 2027 AP Biology exam?", answer: "Princeton Review's 29th Edition (August 4, 2026) and Barron's AP Biology Premium 2027. Princeton Review's 30th Edition is listed for August 3, 2027." },
      { question: "Which AP Biology book is longer, Barron's or Princeton Review?", answer: "They're the same length, 432 pages, with six tests each. Princeton Review prints three of its tests and Barron's prints two." },
      { question: "Can I pass AP Biology with just a prep book?", answer: "A book is a review, not a replacement for the course. Use it with AP Classroom and your class notes." },
    ],
  },
  '/books/ap-psychology-prep-books-barrons-vs-princeton-review': {
    bestFor: "Best for: AP Psychology students taking the revised exam in May 2027.",
    faqs: [
      { question: "What is the best AP Psychology prep book for 2027?", answer: "Princeton Review AP Psychology Premium Prep, 24th Edition for five practice tests. Barron's AP Psychology Premium 2027 has four, in a shorter book with step-by-step help on both free-response questions." },
      { question: "Can I use an old AP Psychology prep book?", answer: "Not a book from before 2025. The course and exam changed for the 2024-25 school year, including the free-response questions." },
      { question: "How many practice tests are in Barron's AP Psychology Premium 2027?", answer: "Four: three in the book and one online." },
      { question: "Is the AP Psychology exam digital?", answer: "Yes. Princeton Review describes the 24th Edition as preparing you for the digital AP Psychology exam, taken in the Bluebook app." },
    ],
  },
  '/books/ap-english-language-prep-books-barrons-vs-princeton-review': {
    bestFor: "Best for: AP English Language students who want to raise their essay scores.",
    faqs: [
      { question: "What is the best AP English Language prep book?", answer: "It's close, with eight tests each. Princeton Review's 21st Edition has four tests online, like the digital exam. Barron's 2027 edition prints five and adds annotated passages and grammar practice." },
      { question: "How many practice tests are in Princeton Review AP English Language Premium Prep?", answer: "Eight: four in the book and four online." },
      { question: "What essays are on the AP English Language exam?", answer: "Three: synthesis, rhetorical analysis and argument." },
      { question: "Is AP Lang or AP Lit the one with rhetorical analysis?", answer: "AP English Language. AP English Literature focuses on poetry and fiction." },
    ],
  },
  '/books/best-ap-prep-books': {
    bestFor: "Best for: students taking one or more AP exams in May 2027.",
    faqs: [
      { question: "Is Princeton Review or Barron's better for AP exams?", answer: "It depends on the subject. For May 2027 we pick Barron's for Calculus, U.S. History, World History, Statistics, U.S. Government, Human Geography and English Literature, and Princeton Review for Biology, Psychology and English Language." },
      { question: "Which AP prep book edition is for May 2027?", answer: "Barron's 2027 editions and Princeton Review editions published in August 2026, such as AP Biology Premium Prep, 29th Edition." },
      { question: "Are AP prep books worth it?", answer: "They are worth it for a full review and extra practice tests. AP Classroom and past free-response questions on AP Central are free, so use those too." },
      { question: "Can I use last year's AP prep book?", answer: "It depends on the subject. Don't for AP Statistics, which was redesigned for May 2027. AP U.S., World and European History changed their short-answer and long essay questions, AP Gov added four required documents, and AP Calculus changed its multiple-choice timing. For AP Psychology, use a book from 2025 or later." },
    ],
  },
  '/books/best-digital-sat-prep-books': {
    bestFor: "Best for: students who want one SAT book to work through from start to finish.",
    faqs: [
      { question: "What is the best SAT prep book for 2027?", answer: "Princeton Review SAT Premium Prep 2027 is the best all-round pick, with six full-length tests (three in the book, three section-adaptive online), full content review and study plans. Barron's SAT Study Guide Premium 2027 suits students aiming for 1400 or higher." },
      { question: "Are older SAT prep books still useful?", answer: "Only books written for the Digital SAT, from 2023 on. Books for the paper SAT have longer reading passages, no adaptive modules and an older calculator policy, so they practise the wrong test." },
      { question: "Do I need a book if Bluebook practice tests are free?", answer: "Not always. The free Bluebook tests and Khan Academy are enough for some students. A book helps when you need lessons on topics you miss, more questions of one type, or a study plan." },
      { question: "When does the 2028 edition of Princeton Review SAT Premium Prep come out?", answer: "Penguin Random House lists the 2028 paperback for May 4, 2027. The 2027 edition is the current one for test dates through spring 2027." },
    ],
  },
  '/books/princeton-review-sat-premium-prep-vs-sat-prep-2027': {
    bestFor: "Best for: families deciding between the two 2027 Princeton Review SAT books.",
    faqs: [
      { question: "What is the difference between Princeton Review SAT Premium Prep and SAT Prep?", answer: "Premium Prep 2027 has six full-length tests, video lessons, 250 online flashcards, study plans and admissions extras, and lists at $37.99. SAT Prep 2027 has four tests and the same lessons for $24.99." },
      { question: "Is Princeton Review SAT Premium Prep worth the extra money?", answer: "It is if you will use the extra practice tests and the study plans. If you plan to take the free Bluebook tests from the College Board, the regular edition covers the lessons for less." },
      { question: "Are the Princeton Review practice tests adaptive?", answer: "The online tests are. Premium Prep 2027 has three section-adaptive online tests and SAT Prep 2027 has two adaptive online tests. The tests printed in the book are paper versions." },
      { question: "Is the 2027 edition for the Digital SAT?", answer: "Yes. Both 2027 editions cover the digital question types, the two-module format and the on-screen calculator." },
    ],
  },
  '/books/official-digital-sat-study-guide-worth-it': {
    bestFor: "Best for: students who want the College Board's official tests on paper.",
    faqs: [
      { question: "Is the Official Digital SAT Study Guide worth it?", answer: "It is worth it if you want the four official practice tests on paper. As a main study book it is thin on teaching, and the same tests are free in the Bluebook app." },
      { question: "Are the tests in the Official Digital SAT Study Guide free online?", answer: "Yes. Barnes & Noble's listing says the book's practice tests are also available in Bluebook at no charge." },
      { question: "Is there a 2026 or 2027 edition of the Official Digital SAT Study Guide?", answer: "The current College Board guide is the 2023 edition, written for the Digital SAT. Other publishers reprint yearly, but the College Board has not." },
      { question: "What should I buy instead of the Official SAT Study Guide?", answer: "For lessons plus practice, Princeton Review SAT Premium Prep 2027 or SAT Prep 2027. For hard drills, Barron's SAT Study Guide Premium 2027." },
    ],
  },
  '/books/best-psat-prep-books': {
    bestFor: "Best for: juniors who could qualify for National Merit.",
    faqs: [
      { question: "What is the best PSAT prep book?", answer: "Barron's PSAT/NMSQT Premium Study Guide 2027 is the best pick for National Merit hopefuls. Princeton Review PSAT/NMSQT Prep is the gentler guide; its 2027 paperback comes out January 19, 2027." },
      { question: "Can I use an SAT prep book for the PSAT?", answer: "Yes. The PSAT/NMSQT and SAT share the same digital format and question types. An SAT book covers everything on the PSAT and stays useful after it." },
      { question: "Does the PSAT count for National Merit as a sophomore?", answer: "No. National Merit uses the PSAT/NMSQT taken in the junior year. Sophomore scores are practice." },
      { question: "When should I start studying for the PSAT?", answer: "The summer before junior year. Schools give the PSAT/NMSQT in October, and the 2026 window ran from October 1 to 30. The 2027 dates haven't been posted yet." },
    ],
  },
  '/books/best-act-prep-books-enhanced-act': {
    bestFor: "Best for: students taking the shorter Enhanced ACT in 2026 or 2027.",
    faqs: [
      { question: "What is the best ACT prep book for the Enhanced ACT?", answer: "The Official ACT Prep Guide 2026-2027 for real practice tests, paired with Princeton Review Enhanced ACT Prep 2027 or Premium Prep 2027 for lessons and strategy." },
      { question: "Can I use an old ACT prep book?", answer: "Not for timing. Books written before the Enhanced ACT practise a longer test with required Science. Use a 2026-2027 or 2027 edition." },
      { question: "Is Science still on the ACT?", answer: "Science is optional on the Enhanced ACT, like Writing, and is not part of the composite score. Some colleges may still ask for it, so check the schools on your list." },
      { question: "How many practice tests are in the Official ACT Prep Guide 2026-2027?", answer: "Four full-length tests, each with the optional writing test, according to ACT and Barnes & Noble." },
    ],
  },
  '/books/princeton-review-enhanced-act-prep-vs-premium-2027': {
    bestFor: "Best for: families choosing between the two 2027 Princeton Review ACT books.",
    faqs: [
      { question: "What is the difference between Princeton Review Enhanced ACT Prep and Premium Prep?", answer: "Premium Prep 2027 has seven full-length tests, video tutorials, study plans and admissions extras for $37.99 list. Enhanced ACT Prep 2027 has five tests and the same lessons for $24.99." },
      { question: "Is Princeton Review ACT Premium Prep worth it?", answer: "It is if you will use seven practice tests. If you are also buying the Official ACT Prep Guide, the regular edition plus the official tests gives you plenty of practice." },
      { question: "Are the 2027 Princeton Review ACT books for the Enhanced ACT?", answer: "Yes. Penguin Random House describes both as updated for the shorter Enhanced ACT, with review for the optional Science section." },
      { question: "When did the 2027 Princeton Review ACT books come out?", answer: "Both paperbacks were published December 1, 2026." },
    ],
  },
  '/books/best-isee-and-ssat-prep-books': {
    bestFor: "Best for: families preparing a child for a private school entrance test.",
    faqs: [
      { question: "What is the best ISEE prep book?", answer: "Princeton Review ISEE Prep, 2nd Edition (June 2026). It covers the Lower, Middle and Upper Levels with three full-length tests and more than 700 drill questions." },
      { question: "What is the best SSAT prep book?", answer: "For the Upper Level, 1,000 Practice Questions for the Upper Level SSAT and ISEE has an SSAT test in the book and another online, and Ivy Global's SSAT practice test books add more full tests." },
      { question: "Is the ISEE or SSAT harder?", answer: "Neither is harder overall, but they differ. The ISEE has sentence completion and quantitative comparison questions; the SSAT has analogies and a different scoring scale. Ask each school which test it accepts." },
      { question: "When should my child start preparing for the ISEE or SSAT?", answer: "The summer before a fall or winter test date leaves time for lessons and two or three timed practice tests." },
    ],
  },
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
  '/wfh/elgato-stream-deck-mk2-vs-logitech-mx-creative-console': {
    bestFor: 'Best for: choosing between a 15-key button grid and Logitech’s keypad with a separate dialpad.',
    faqs: [
      { question: 'Is the MX Keypad the same as the MX Creative Console?', answer: 'No. The full MX Creative Console pairs a nine-key LCD keypad with a separate wireless dialpad. The standalone MX Keypad, announced September 8, 2026 at a $99.99 US launch price, has the keypad without the dialpad.' },
      { question: 'How many keys does each one have?', answer: 'The Stream Deck MK.2 has 15 LCD keys. The Logitech keypad has nine, with paging controls, so you switch pages to reach more commands.' },
      { question: 'Does Elgato make a Stream Deck with dials?', answer: 'Yes. Elgato lists the Stream Deck + with 8 keys, 4 dials and a touch strip, and the Stream Deck + XL with 36 keys and 6 dials. The MK.2 has buttons only.' },
      { question: 'Which is better for streaming or for photo and video editing?', answer: 'For streaming scenes and audio actions, start with the Stream Deck MK.2 and check its plugins for your apps. For repeated adjustments with a dial, start with the full MX Creative Console.' },
      { question: 'What software do they need?', answer: 'The Stream Deck uses Elgato’s Stream Deck app and its plugins. The Logitech devices use Logi Options+. Check that the actions you need are supported on your computer before you buy.' },
    ],
  },
  '/wfh/secretlab-titan-evo-vs-ergotune-supreme': {
    bestFor: 'Best for: choosing between a foam gaming-style chair and a mesh office-style chair.',
    faqs: [
      { question: 'Is the Secretlab TITAN Evo foam or mesh?', answer: 'Foam. TITAN Evo is an upholstered chair with cold-cure foam that Secretlab calls medium-firm. The ErgoTune Supreme uses a mesh seat and back.' },
      { question: 'What size TITAN Evo should I get?', answer: 'Secretlab’s size guide lists Small up to 169 cm (about 5 ft 6 in), Regular from 170 to 189 cm (about 5 ft 7 in to 6 ft 2 in) and XL from 181 to 205 cm (about 5 ft 11 in to 6 ft 9 in), with weight limits for each.' },
      { question: 'Is the TITAN Evo Lite the same chair?', answer: 'No. TITAN Evo Lite is a separately named chair. Check that the listing says TITAN Evo and the size you picked.' },
      { question: 'Can I buy the ErgoTune Supreme in the US?', answer: 'The Supreme page we reviewed is a regional store priced in Singapore dollars. Confirm delivery, returns and warranty service for your country with ErgoTune before you order.' },
    ],
  },
  '/books/agatha-christie-vs-arthur-conan-doyle': {
    bestFor: 'Best for: deciding whether to start with Poirot or with Sherlock Holmes.',
    faqs: [
      { question: 'Who came first, Sherlock Holmes or Hercule Poirot?', answer: 'Sherlock Holmes. He first appeared in A Study in Scarlet in 1887. Poirot first appeared in The Mysterious Affair at Styles in 1920.' },
      { question: 'Should I read Christie or Doyle first?', answer: 'Read Christie first if you want one novel built around suspects and a final reveal. Read Doyle first if you want short cases you can finish in one sitting.' },
      { question: 'Which Poirot book should I start with?', answer: 'The Mysterious Affair at Styles is Poirot’s first case and a good start. Save The Murder of Roger Ackroyd until you can read it without spoilers.' },
      { question: 'Which Sherlock Holmes book should I read first?', answer: 'Start with The Adventures of Sherlock Holmes for twelve short cases. Pick The Hound of the Baskervilles if you want a full-length Holmes novel.' },
      { question: 'How many Sherlock Holmes stories are there?', answer: 'Doyle wrote four Holmes novels and 56 short stories.' },
    ],
  },
  '/home-kitchen/best-coffee-makers-under-100': {
    bestFor: 'Best for: choosing a drip coffee maker for a shared pot, or for pots plus single cups, around $100.',
    faqs: [
      { question: 'Should I get a carafe coffee maker or one that also takes pods?', answer: 'Get a carafe machine like the Cuisinart DCC-3200NAS if your household drinks the same pot. Get a pot-plus-single-serve machine like the FlexBrew Trio 49902 if people regularly want different coffee or leave at different times.' },
      { question: 'Can the FlexBrew Trio use ground coffee in single-serve mode?', answer: 'Yes. Hamilton Beach includes a pod holder and a single-serve grounds basket, so you can use compatible pods or your own ground coffee.' },
      { question: 'Can I brew a small pot in the Cuisinart DCC-3200NAS?', answer: 'Yes. It has a 1 to 4 cup setting for smaller carafe batches, plus regular and bold strength and 24-hour programming.' },
      { question: 'Is a 14-cup coffee maker too big for one person?', answer: 'Not if it has a small-batch setting, but the cup marks use a small coffee-cup measure, not a mug. Measure what you actually drink before picking a size.' },
      { question: 'How do I keep a drip coffee maker clean?', answer: 'Follow the cleaning section of your model’s manual. Rinse the carafe, filter basket and any pod or grounds holder after use, and descale when the manual says to.' },
    ],
  },
  '/home-kitchen/best-solar-powered-attic-fans': {
    bestFor: 'Best for: homeowners whose attic assessment supports a powered fan and who are comparing two documented models.',
    faqs: [
      { question: 'Are solar attic fans worth it?', answer: 'Only when an assessment shows your attic needs powered ventilation. ENERGY STAR and DOE guidance warn that with blocked intake vents or ceiling leaks, a fan can pull cooled air from the house. Air sealing and insulation often come first.' },
      { question: 'Should I get a roof-mount or gable-mount solar attic fan?', answer: 'It depends on your attic and roof. A gable fan mounts on an end wall, while a roof fan needs a roof opening and flashing. Natural Light sells the SAF48 as a roof-mount model and the SAF48G as a gable-mount model, so match the model to the installer’s plan.' },
      { question: 'Do solar attic fans run at night?', answer: 'A solar-only fan runs when its panel has enough sun. The iLiving ILG8SF301A includes an AC/DC adapter as a power option. Ask your installer whether running after sunset helps your attic.' },
      { question: 'Is a higher CFM fan better?', answer: 'Not by itself. The Natural Light SAF48 is rated up to 1,881 CFM and the iLiving ILG8SF301A at 1,150 CFM, but the right size depends on your attic and its intake vents, not the largest number.' },
    ],
  },
  '/books/best-books-on-relationships': {
    bestFor: 'Best for: couples or partners choosing one relationship book to read and discuss.',
    faqs: [
      { question: 'What is the best relationship book to read with a partner?', answer: 'The Seven Principles for Making Marriage Work has exercises to do together. Hold Me Tight is built around a series of conversations. The 5 Love Languages is the quickest to read and discuss.' },
      { question: 'Is Attached a good book for understanding relationship patterns?', answer: 'Yes, as a way to talk about patterns like needing closeness or space. Use it to start a conversation, not to label yourself or your partner.' },
      { question: 'Can a relationship book replace couples therapy?', answer: 'No. These books can give you shared language and exercises, but they are not a substitute for a counselor, especially if there is ongoing conflict or any safety concern.' },
    ],
  },
  '/books/best-beach-reads': {
    bestFor: 'Best for: picking one easy, absorbing book for a trip or a summer weekend.',
    faqs: [
      { question: 'What is a good beach read for romance fans?', answer: 'Beach Read by Emily Henry or The Unhoneymooners by Christina Lauren. Both are light and funny with a clear romantic setup.' },
      { question: 'What is a good beach read with a mystery?', answer: 'The Guest List by Lucy Foley, a wedding on a remote island with a murder to solve.' },
      { question: 'Should I take a paperback or a Kindle on vacation?', answer: 'A paperback is cheap to risk at the beach. A Kindle holds many books and some models are waterproof. Pick by what you would rather lose or get sandy.' },
    ],
  },
  '/books/authors/best-lee-child-books': {
    bestFor: 'Best for: choosing a first Jack Reacher novel without reading the whole series in order.',
    faqs: [
      { question: 'Do I need to read the Jack Reacher books in order?', answer: 'No. Most can be read alone. Publication order starts with Killing Floor (1997), and the run that begins with 61 Hours reads best in order.' },
      { question: 'What is the best Jack Reacher book to start with?', answer: 'Killing Floor, the first book, is the simplest start. One Shot is a good choice if you want a single case with a clear premise.' },
      { question: 'Does Lee Child still write the Reacher books?', answer: 'Recent books are credited to Lee Child and his brother Andrew Child, such as Better Off Dead from 2021.' },
    ],
  },
  '/books/genre-fiction/best-spy-thriller-books': {
    bestFor: 'Best for: finding a first spy novel by the kind of intrigue you want.',
    faqs: [
      { question: 'What is the best classic spy novel to start with?', answer: 'The Spy Who Came in from the Cold by John le Carré is short and focused. Tinker Tailor Soldier Spy is longer and built around finding a mole.' },
      { question: 'What is a good modern spy thriller?', answer: 'Slow Horses by Mick Herron for wit and office politics, Red Sparrow for opposing intelligence officers, or I Am Pilgrim for a large international chase.' },
      { question: 'Is a James Bond novel worth reading?', answer: 'Yes, if you enjoy the films. From Russia with Love is a strong choice because Bond is the target of the plot.' },
    ],
  },
  '/books/hemingway-vs-fitzgerald': {
    bestFor: 'Best for: deciding whether to start with Hemingway or Fitzgerald.',
    faqs: [
      { question: 'Should I read Hemingway or Fitzgerald first?', answer: 'Start with Fitzgerald’s The Great Gatsby if you want a short, lyrical novel. Start with Hemingway’s The Sun Also Rises if you want spare, plain prose.' },
      { question: 'Were Hemingway and Fitzgerald friends?', answer: 'Yes. They knew each other in Paris in the 1920s, and Hemingway wrote about Fitzgerald in his memoir A Moveable Feast.' },
      { question: 'What should I read after The Great Gatsby?', answer: 'Tender Is the Night is Fitzgerald’s longer next step. It is slower and more personal than Gatsby.' },
    ],
  },
}
