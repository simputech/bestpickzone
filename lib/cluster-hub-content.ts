import type { ShopperHubContent } from '@/components/ShopperHub'

type HubLink = { href: string; title: string }
type HubGroup = { id: string; title: string; note: string; items: HubLink[] }
export type ClusterHub = {
  content: ShopperHubContent
  groups: HubGroup[]
  parent: HubLink
  kicker: string
  description: string
  updated: string
}

// Topic hubs that gather one shopping decision in one place. Every link points to an existing page.
export const clusterHubs: Record<'home-espresso' | 'desk-setup' | 'e-readers', ClusterHub> = {
  'home-espresso': {
    parent: { href: '/coffee', title: 'Coffee' },
    kicker: 'Home espresso hub',
    updated: '2026-12-13',
    description: 'Plan a home espresso setup in order: machine, grinder, then the scale, portafilter and milk tools that fit it. Every Bambino, Gaggia and grinder guide in one place.',
    content: {
      path: '/coffee/home-espresso-setup',
      name: 'Home espresso setup',
      title: 'Home espresso setup: machine, grinder, then the gear that fits',
      intro: 'A good home espresso setup is built in order. Pick the machine for how you make drinks, budget a grinder that can grind fine enough for it, then add only the accessories your exact machine needs. These guides follow that order.',
      choices: [
        { need: 'I am choosing between the Bambino and Bambino Plus', check: 'The espresso parts match. Decide whether you want the milk steamed for you.', href: '/coffee/breville-bambino-vs-bambino-plus', title: 'Bambino vs Bambino Plus' },
        { need: 'I am choosing between the Bambino Plus and Gaggia Classic Pro', check: 'Decide whether you want automatic milk steaming or a manual wand and room to upgrade later.', href: '/coffee/breville-bambino-plus-vs-gaggia-classic-pro', title: 'Bambino Plus vs Gaggia Classic Pro' },
        { need: 'I want a machine with a built-in grinder', check: 'Compare grinder range, dosing and cleanup on the two most common all-in-one machines.', href: '/coffee/breville-barista-express-vs-delonghi-la-specialista', title: "Barista Express vs De'Longhi La Specialista" },
        { need: 'I already own a Bambino or Bambino Plus', check: 'Match the 54 mm basket first, then add a grinder, scale and tamper that fit it.', href: '/coffee/what-to-buy-with-your-breville-bambino-plus', title: 'What to buy with a Bambino Plus' },
        { need: 'I already own a Gaggia Classic Pro', check: 'Name the step you want to improve before buying upgrades for the 58 mm group.', href: '/coffee/best-gaggia-classic-pro-upgrades', title: 'Gaggia Classic Pro upgrades' },
      ],
      comparison: { title: 'Pick a path before you pick a model', rows: [
        { choice: 'Compact machine with automatic milk', fit: 'You want lattes with little practice and have limited counter space.', tradeoff: 'Budget a separate espresso grinder and check basket size for accessories.' },
        { choice: 'Manual machine you can upgrade', fit: 'You want to learn the process and change parts over time.', tradeoff: 'Steaming milk takes practice, and upgrades add to the total cost.' },
        { choice: 'Machine with a built-in grinder', fit: 'You want one appliance on the counter and a simpler purchase.', tradeoff: 'The built-in grinder limits later grinder upgrades, and the machine is larger.' },
        { choice: 'Used machine', fit: 'You want a known model for less money and can check condition.', tradeoff: 'Ask for model-label photos, included parts and return terms before buying.' },
      ] },
      checklist: [
        'Count the grinder in your budget. Most entry machines need a grinder made for espresso, not a drip-coffee grinder.',
        'Write down the portafilter size of your machine (for example 54 mm or 58 mm) before buying baskets, tampers or funnels.',
        'Measure the space under the group head and on the drip tray before choosing a scale.',
        'Decide how you will steam milk: automatic wand, manual wand or a separate frother.',
      ],
      related: [
        { href: '/coffee', title: 'All coffee guides', description: 'Filter, pour-over, French press and batch coffee guides, plus grinder and kettle comparisons.' },
        { href: '/coffee/best-espresso-machine-under-200', title: 'Espresso on a budget', description: 'What works under $200 and what you give up.' },
        { href: '/home-kitchen/best-coffee-makers-under-100', title: 'Drip coffee makers around $100', description: 'Not ready for espresso? A carafe brewer or a pot-plus-pod machine.' },
        { href: '/coffee/best-coffee-beans-for-espresso', title: 'Best coffee beans for espresso', description: 'Easy blends to start with and how to read the roast date.' },
        { href: '/coffee/is-the-breville-bambino-plus-worth-it', title: 'Is the Bambino Plus worth it?', description: 'Who should buy it and who should not.' },
        { href: '/coffee/best-gifts-for-coffee-lovers', title: 'Gifts for coffee lovers', description: 'Gift ideas sorted by how the person already brews.' },
      ],
    },
    groups: [
      { id: 'machines', title: 'Choose the machine', note: 'Compare workflows, milk steaming and counter space.', items: [
        { href: '/coffee/breville-bambino-vs-bambino-plus', title: 'Breville Bambino vs Bambino Plus' },
        { href: '/coffee/breville-bambino-plus-vs-gaggia-classic-pro', title: 'Breville Bambino Plus vs Gaggia Classic Pro E24' },
        { href: '/coffee/breville-barista-express-vs-delonghi-la-specialista', title: "Breville Barista Express vs De'Longhi La Specialista" },
        { href: '/coffee/delonghi-rivelia-vs-magnifica-evo', title: "De'Longhi Rivelia vs Magnifica Evo" },
        { href: '/coffee/breville-barista-touch-vs-delonghi-rivelia', title: "Breville Barista Touch vs De'Longhi Rivelia" },
        { href: '/coffee/best-used-breville-espresso-machines-ebay', title: 'Used Breville espresso machines: what to check' },
      ] },
      { id: 'grinders', title: 'Choose the grinder', note: 'Match grind range and dosing to your machine.', items: [
        { href: '/coffee/best-espresso-grinders-for-breville-bambino', title: 'Best espresso grinders for the Breville Bambino and Bambino Plus' },
        { href: '/coffee/best-espresso-grinders-gaggia-classic-pro', title: 'Best espresso grinders for the Gaggia Classic Pro' },
        { href: '/coffee/best-grinders-for-delonghi-dedica', title: "Best grinders for a De'Longhi Dedica" },
        { href: '/coffee/baratza-encore-esp-vs-fellow-opus-2', title: 'Baratza Encore ESP vs Fellow Opus 2' },
      ] },
      { id: 'accessories', title: 'Add accessories that fit', note: 'Check basket size, drip tray clearance and milk routine.', items: [
        { href: '/coffee/what-to-buy-with-your-breville-bambino-plus', title: 'What to buy with your Breville Bambino Plus' },
        { href: '/coffee/what-to-buy-with-breville-barista-express', title: 'What to buy with a Breville Barista Express' },
        { href: '/coffee/breville-barista-express-impress-accessories', title: 'Breville Barista Express Impress accessories' },
        { href: '/coffee/breville-barista-pro-accessories', title: 'Breville Barista Pro accessories' },
        { href: '/coffee/breville-oracle-jet-accessories', title: 'Breville Oracle Jet accessories' },
        { href: '/coffee/ninja-luxe-cafe-accessories', title: 'Ninja Luxe Café accessories' },
        { href: '/coffee/best-dedica-upgrades', title: "De'Longhi Dedica upgrades in order" },
        { href: '/coffee/best-gaggia-classic-pro-upgrades', title: 'Best Gaggia Classic Pro upgrades' },
        { href: '/coffee/best-bottomless-portafilters-gaggia-classic-pro', title: 'Best bottomless portafilters for the Gaggia Classic Pro' },
        { href: '/coffee/best-low-profile-espresso-scales', title: 'Best low-profile espresso scales for small drip trays' },
        { href: '/coffee/acaia-lunar-vs-timemore-black-mirror-nano', title: 'Acaia Lunar vs Timemore Black Mirror Nano' },
        { href: '/coffee/best-milk-frothers', title: 'Best milk frothers for lattes and cold foam' },
      ] },
      { id: 'space', title: 'Fit it in your kitchen', note: 'Plan the counter, cabinets and storage around the machine.', items: [
        { href: '/coffee/complete-small-kitchen-home-coffee-bar-setup', title: 'Small kitchen home coffee bar setup' },
        { href: '/coffee/best-coffee-makers-for-low-cabinets', title: 'Best coffee makers for low kitchen cabinets' },
      ] },
    ],
  },
  'desk-setup': {
    parent: { href: '/wfh', title: 'WFH' },
    kicker: 'Desk setup hub',
    updated: '2026-12-13',
    description: 'Build a home office desk setup one decision at a time: desk, chair, monitor arm, mouse and keyboard, webcam and lighting. Every head-to-head comparison in one place.',
    content: {
      path: '/wfh/desk-setup-guide',
      name: 'Desk setup',
      title: 'Desk setup guide: desk, chair, screens and controls compared',
      intro: 'Set up a desk in the order that affects your body most: the desk height, then the chair, then where the screens sit, then what you touch all day. Each section below links the head-to-head comparisons for that decision.',
      choices: [
        { need: 'I want a standing desk', check: 'Measure the space and the load you will put on it, then compare frames and warranties.', href: '/wfh/fully-jarvis-vs-uplift-v2-standing-desk', title: 'Fully Jarvis vs Uplift V2' },
        { need: 'I need a better chair', check: 'Check seat depth, arm adjustment and your height before comparing brands.', href: '/wfh/herman-miller-aeron-vs-steelcase-gesture', title: 'Herman Miller Aeron vs Steelcase Gesture' },
        { need: 'My monitor sits too low or too close', check: 'Check desk depth, clamp thickness and monitor weight before choosing an arm.', href: '/wfh/ergotron-lx-vs-amazon-basics-monitor-arm', title: 'Ergotron LX vs Amazon Basics arm' },
        { need: 'I want a better mouse and keyboard', check: 'Start with the computers you use and whether you switch between them.', href: '/wfh/logitech-mx-master-3s-vs-apple-magic-mouse', title: 'MX Master 3S vs Apple Magic Mouse' },
      ],
      comparison: { title: 'Fix the biggest problem first', rows: [
        { choice: 'Desk or converter', fit: 'You sit all day or your desk is the wrong height.', tradeoff: 'A full desk is a bigger purchase. A converter keeps your desk but takes up depth.' },
        { choice: 'Chair', fit: 'You feel discomfort after an hour or two of sitting.', tradeoff: 'Fit matters more than brand. Check the return policy before buying.' },
        { choice: 'Monitor arm or dock', fit: 'Screens are too low, too close, or you plug in a laptop every day.', tradeoff: 'Check clamp fit, monitor weight and your laptop ports first.' },
        { choice: 'Mouse, keyboard or controls', fit: 'Your hands or wrists get tired, or you repeat the same shortcuts.', tradeoff: 'Check operating system support and layout before buying.' },
      ] },
      checklist: [
        'Measure desk width and depth, and note what is under it, before buying a desk, converter or arm.',
        'Write down your height and preferred sitting position when comparing chairs.',
        'List the ports on your laptop before buying a dock or second monitor.',
        'Check return windows on chairs and desks. These are the hardest items to judge from specs alone.',
      ],
      related: [
        { href: '/wfh', title: 'All work-from-home guides', description: 'Webcams, lighting, docks and small-space office plans.' },
        { href: '/wfh/desk-setup-under-300', title: 'Desk setup under $300', description: 'How to split a small budget across screen, keyboard and light.' },
        { href: '/wfh/is-a-standing-desk-worth-it', title: 'Is a standing desk worth it?', description: 'Who benefits, and what to buy instead.' },
        { href: '/tech', title: 'Tech guides', description: 'Monitors, keyboards, headphones and laptops.' },
      ],
    },
    groups: [
      { id: 'desks', title: 'Desks and converters', note: 'Height range, frame strength and desk depth.', items: [
        { href: '/wfh/fully-jarvis-vs-uplift-v2-standing-desk', title: 'Fully Jarvis vs Uplift V2 standing desk' },
        { href: '/wfh/vari-desk-converter-vs-vivo-desk-riser', title: 'Vari Pro Plus 36 vs VIVO desk riser' },
        { href: '/wfh/best-standing-desks-for-tall-people', title: 'Best standing desks for tall people' },
        { href: '/wfh/best-desks-for-49-inch-ultrawide-monitor', title: 'Desks for a 49-inch ultrawide monitor' },
        { href: '/wfh/standing-desk-setup-for-dual-monitor-ultrawide-workflow', title: 'Standing desk setup for dual monitors or an ultrawide' },
        { href: '/wfh/ultimate-kitchen-table-home-office-setup', title: 'Kitchen table home office setup' },
      ] },
      { id: 'chairs', title: 'Chairs and seating', note: 'Fit, adjustment range and return terms.', items: [
        { href: '/wfh/herman-miller-aeron-vs-steelcase-gesture', title: 'Herman Miller Aeron vs Steelcase Gesture' },
        { href: '/wfh/secretlab-titan-evo-vs-ergotune-supreme', title: 'Secretlab Titan Evo vs ErgoTune Supreme' },
        { href: '/wfh/autonomous-ergochair-pro-vs-hinomi-h1-pro', title: 'Autonomous ErgoChair Pro vs Hinomi H1 Pro' },
        { href: '/wfh/purple-royal-seat-cushion-vs-cushion-lab', title: 'Purple Royal seat cushion vs Cushion Lab' },
        { href: '/wfh/best-ergonomic-chairs-for-sciatica-and-lower-back-pain', title: 'Office chairs for back pain: fit and adjustments' },
        { href: '/wfh/best-used-herman-miller-aeron-chairs-ebay', title: 'Used Aeron chairs: size, condition and warranty' },
      ] },
      { id: 'screens', title: 'Screens, arms and docks', note: 'Clamp fit, monitor weight and laptop ports.', items: [
        { href: '/wfh/ergotron-lx-vs-amazon-basics-monitor-arm', title: 'Ergotron LX vs Amazon Basics monitor arm' },
        { href: '/wfh/best-monitor-arms-for-shallow-desks', title: 'Best monitor arms for shallow desks' },
        { href: '/wfh/best-monitor-arms-for-49-inch-ultrawide', title: 'Monitor arms for a 49-inch super ultrawide' },
        { href: '/wfh/best-usb-c-docks-for-two-monitors', title: 'Best USB-C docks for two monitors' },
        { href: '/tech/best-budget-monitors', title: 'Best budget monitors' },
      ] },
      { id: 'controls', title: 'Mouse, keyboard and controls', note: 'Operating system support, layout and repeated tasks.', items: [
        { href: '/wfh/logitech-mx-master-3s-vs-apple-magic-mouse', title: 'Logitech MX Master 3S vs Apple Magic Mouse' },
        { href: '/wfh/logitech-mx-keys-s-vs-apple-magic-keyboard', title: 'Logitech MX Keys S vs Apple Magic Keyboard' },
        { href: '/wfh/elgato-stream-deck-mk2-vs-logitech-mx-creative-console', title: 'Elgato Stream Deck MK.2 vs Logitech MX Creative Console' },
        { href: '/tech/best-mechanical-keyboards', title: 'Best mechanical keyboards' },
      ] },
      { id: 'calls', title: 'Camera and lighting', note: 'How you look and sound on calls.', items: [
        { href: '/wfh/logitech-brio-4k-vs-logitech-c920', title: 'Logitech Brio 4K vs Logitech C920' },
        { href: '/wfh/best-webcams-for-working-from-home', title: 'Best webcams for working from home' },
        { href: '/wfh/best-video-call-lighting-for-glasses', title: 'Best video-call lighting for people who wear glasses' },
        { href: '/wfh/monitor-light-bars-for-curved-ultrawide-monitors', title: 'Monitor light bars for curved ultrawide monitors' },
      ] },
    ],
  },
  'e-readers': {
    parent: { href: '/tech', title: 'Tech' },
    kicker: 'Kindle and e-reader hub',
    updated: '2026-12-13',
    description: 'Choose a Kindle or e-reader by how you read, decide whether Kindle Unlimited or Audible fits your habit, and find books worth loading on it.',
    content: {
      path: '/tech/kindle-and-e-readers',
      name: 'Kindle and e-readers',
      title: 'Kindle and e-reader guide: the device, the membership and what to read',
      intro: 'Pick an e-reader by what you read and where you read it. Then decide whether a reading or listening membership saves you money compared with buying books one at a time. The guides below cover each step.',
      choices: [
        { need: 'I am choosing a Kindle', check: 'Compare screen size, waterproofing, color and note-taking against how you read.', href: '/tech/which-kindle-to-buy', title: 'Which Kindle should you buy?' },
        { need: 'I am buying for a reader', check: 'Solve one reading annoyance, like light, comfort or page marking.', href: '/books/reader-picks/best-gifts-for-book-lovers', title: 'Gifts for book lovers' },
        { need: 'I read several books a month', check: 'Check whether the books you want are in the catalog before a trial renews.', href: '/amazon-offers/kindle-unlimited-free-trial-reading-test', title: 'Test Kindle Unlimited before it renews' },
        { need: 'I would rather listen', check: 'Compare monthly access with credits for books you keep.', href: '/amazon-offers/audible-standard-free-trial', title: 'Audible Standard vs Premium Plus' },
      ],
      comparison: { title: 'Match the device to how you read', rows: [
        { choice: 'Basic text reading', fit: 'You mostly read novels and want the smallest, lightest option.', tradeoff: 'Check whether you need waterproofing or a larger screen.' },
        { choice: 'Reading in the bath or by the pool', fit: 'Your e-reader may get wet.', tradeoff: 'Confirm the waterproof rating on the exact model.' },
        { choice: 'Comics, cookbooks or color covers', fit: 'Color helps the books you read.', tradeoff: 'Compare price and battery life with a black-and-white model.' },
        { choice: 'Notes and PDFs', fit: 'You mark up documents or want to write by hand.', tradeoff: 'Check the size, the price and whether your files open well.' },
      ] },
      checklist: [
        'List the store where you buy books now. Kindles work best with Amazon books, and library apps vary by region.',
        'Decide whether you want ads on the lock screen. Some models are sold both ways at different prices.',
        'Before a Kindle Unlimited or Audible trial, check that ten books you actually want are included.',
        'Set a reminder for the date a trial or membership renews.',
      ],
      related: [
        { href: '/books', title: 'Book recommendations', description: 'Reading lists by genre, author and reader.' },
        { href: '/amazon-offers', title: 'Amazon memberships', description: 'Prime, Kindle Unlimited and Audible explained, with renewal checks.' },
      ],
    },
    groups: [
      { id: 'devices', title: 'Choose the device', note: 'Screen, waterproofing, color and note-taking.', items: [
        { href: '/tech/which-kindle-to-buy', title: 'Which Kindle should you buy? Every 2026 model compared' },
        { href: '/tech/kindle-on-a-budget', title: 'Kindle on a budget: the cheapest way to start' },
        { href: '/tech/is-the-kindle-paperwhite-worth-it', title: 'Is the Kindle Paperwhite worth it?' },
        { href: '/tech/kindle-models-history', title: 'Every Kindle model in order, 2007 to 2026' },
        { href: '/tech/kindle-scribe-accessories', title: 'Kindle Scribe accessories (2025 models)' },
        { href: '/books/reader-picks/best-gifts-for-book-lovers', title: 'Best gifts for book lovers' },
      ] },
      { id: 'memberships', title: 'Reading and listening memberships', note: 'Compare access with ownership, and check renewal dates.', items: [
        { href: '/amazon-offers/kindle-unlimited-free-trial-reading-test', title: 'Kindle Unlimited trial: test the catalog' },
        { href: '/amazon-offers/kindle-unlimited-24-month-gift', title: 'Kindle Unlimited gift: worth two years?' },
        { href: '/amazon-offers/audible-standard-free-trial', title: 'Audible Standard trial: access, limits and value' },
        { href: '/amazon-offers/audible-premium-plus-annual-membership', title: 'Audible Premium Plus annual: is it worth it?' },
        { href: '/amazon-offers/audible-12-month-gift-membership', title: 'Audible 12-month gift: who is it right for?' },
      ] },
      { id: 'books', title: 'What to read on it', note: 'Lists to fill a new e-reader.', items: [
        { href: '/books/best-audiobooks-on-audible', title: 'Best audiobooks on Audible' },
        { href: '/books/best-book-club-books', title: 'Best book club books' },
        { href: '/books/best-books-of-all-time', title: 'Best books of all time' },
      ] },
    ],
  },
}
