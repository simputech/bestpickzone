// Cheaper Alternatives section: name-brand everyday staples compared with a lower-cost swap.
// Each page compares cost per unit and quality, and says who should switch and who should not.
// Prices are deal and list prices seen on Amazon in late 2026; they move daily, so every page
// tells readers to check the price per unit on the listing before buying.

export const CHEAPER_ALTERNATIVES_PATH = '/cheaper-alternatives'
const TAG = 'althcu-20'

export type SwapProduct = {
  role: 'Name brand' | 'Cheaper pick'
  name: string
  asin: string
  pack: string
  good: string[]
  watch: string[]
}

export type Swap = {
  slug: string
  /** Short label used in the menu and on the hub. */
  label: string
  category: string
  title: string
  h1: string
  description: string
  published: string
  updated: string
  verdict: string
  savings: string
  qualityGap: 'Small' | 'Noticeable' | 'Depends on the job'
  brand: SwapProduct
  budget: SwapProduct
  unit: string
  cost: { brand: string; budget: string; note: string }
  quality: [string, string, string][]
  switchIf: string[]
  stayIf: string[]
  tips: string[]
  faqs: { q: string; a: string }[]
  sources: { label: string; url: string }[]
}

export function amazonUrl(asin: string) {
  return `https://www.amazon.com/dp/${asin}?tag=${TAG}`
}

export const swaps: Swap[] = [
  {
    slug: 'bounty-paper-towels',
    label: 'Bounty paper towels',
    category: 'Paper goods',
    title: 'Cheaper Alternative to Bounty Paper Towels (2026)',
    h1: 'The cheaper alternative to Bounty paper towels',
    description: 'Amazon Basics Flex-Sheets vs Bounty Select-A-Size: about half the cost per roll, a little thinner. Who should switch and who should keep Bounty.',
    published: '2026-12-23',
    updated: '2026-12-23',
    verdict: 'Switch to Amazon Basics 2-Ply Flex-Sheets for everyday wiping and drying. Keep a roll of Bounty only if you regularly scrub wet, greasy messes.',
    savings: 'About 50 to 65% less per roll',
    qualityGap: 'Noticeable',
    brand: {
      role: 'Name brand',
      name: 'Bounty Select-A-Size Paper Towels, 6 Double Rolls',
      asin: 'B07BHXMY66',
      pack: '6 double rolls (Bounty counts this as 12 regular rolls)',
      good: ['Thick sheets that hold together when you scrub', 'Soaks up a big spill with fewer sheets', 'Select-a-size half sheets cut waste'],
      watch: ['Costs about twice as much per roll as store brands', 'Double rolls run out faster than mega rolls'],
    },
    budget: {
      role: 'Cheaper pick',
      name: 'Amazon Basics 2-Ply Flex-Sheets Paper Towels, 12 Rolls',
      asin: 'B09BWFX1L6',
      pack: '12 rolls, 150 sheets each (Amazon counts this as 40 regular rolls)',
      good: ['150 sheets on every roll, so fewer roll changes', 'Flex-sheets tear at half size like Select-A-Size', 'Often under 50 cents per regular roll'],
      watch: ['Thinner; you may reach for a second sheet on big spills', 'Can shred if you scrub a dried mess'],
    },
    unit: 'per regular roll',
    cost: { brand: 'about $0.90 to $1.15', budget: 'about $0.30 to $0.50', note: 'Worked out from recent Amazon prices: Bounty 2 triple rolls (6 regular rolls) at $5.39 to $6.97, and Amazon Basics 12 rolls (40 regular rolls) at $11.92 to $19.42. Each brand defines its own "regular roll", so treat the gap as a guide, not an exact figure.' },
    quality: [
      ['Strength when wet', 'Excellent; the benchmark', 'Fair; fine for wiping, weaker for scrubbing'],
      ['Absorbency', 'High; one or two sheets per spill', 'Good; often one sheet more'],
      ['Feel', 'Thick and quilted', 'Thinner, smooth'],
      ['Sheet size options', 'Select-A-Size half sheets', 'Flex-Sheets half sheets'],
    ],
    switchIf: ['You mostly wipe counters, dry hands and line plates', 'You go through a roll every few days', 'You want fewer roll changes'],
    stayIf: ['You clean up a lot of greasy or wet messes (kids, pets, frying)', 'You use paper towels to scrub instead of a sponge'],
    tips: ['Keep one Bounty roll under the sink for the worst messes and use the cheaper roll on the holder.', 'Tear at the half sheet; most people use a full sheet out of habit.', 'Subscribe & Save on the 12-roll pack usually gives the lowest price per roll.'],
    faqs: [
      { q: 'Is there a paper towel as good as Bounty but cheaper?', a: 'Not quite as strong. Bounty keeps winning strength tests. Amazon Basics Flex-Sheets come closest for everyday wiping at about half the price per roll, but they tear sooner when you scrub.' },
      { q: 'How many Amazon Basics sheets equal one Bounty sheet?', a: 'For light spills, one for one. For a big spill you may need one extra sheet, which still leaves you well ahead on cost.' },
      { q: 'Are Amazon Basics paper towels septic safe?', a: 'Paper towels in general should not be flushed, whatever the brand. Put them in the trash or compost.' },
    ],
    sources: [
      { label: 'Amazon Basics 2-Ply Flex-Sheets, 12 rolls listing', url: 'https://www.amazon.com/dp/B09BWFX1L6' },
      { label: 'Bounty Select-A-Size, 6 double rolls listing', url: 'https://www.amazon.com/dp/B07BHXMY66' },
      { label: "America's Test Kitchen paper towel review", url: 'https://www.americastestkitchen.com/cookscountry/equipment_reviews/1802-paper-towels' },
    ],
  },
  {
    slug: 'charmin-toilet-paper',
    label: 'Charmin toilet paper',
    category: 'Paper goods',
    title: 'Cheaper Alternative to Charmin Toilet Paper (2026)',
    h1: 'The cheaper alternative to Charmin Ultra Soft toilet paper',
    description: 'Amazon Basics 2-Ply vs Charmin Ultra Soft: about half the cost per 100 sheets with bigger rolls, but less plush. See who should switch.',
    published: '2026-12-23',
    updated: '2026-12-23',
    verdict: 'Amazon Basics 2-Ply costs about half as much per sheet and the rolls last longer. It is firmer and less cushiony than Charmin Ultra Soft, so it suits most households but not anyone who cares most about softness.',
    savings: 'About 50% less per 100 sheets',
    qualityGap: 'Noticeable',
    brand: {
      role: 'Name brand',
      name: 'Charmin Ultra Soft Toilet Paper, 12 Mega Rolls',
      asin: 'B0FFPF97RV',
      pack: '12 mega rolls (Charmin counts this as 48 regular rolls); mega rolls have run about 208 to 224 sheets',
      good: ['Thick, cushiony and soft', 'Strong household name; guests rarely notice the brand', 'Easy to find on sale'],
      watch: ['Sheet count per mega roll has shrunk over the years', 'About twice the cost per sheet of store brands'],
    },
    budget: {
      role: 'Cheaper pick',
      name: 'Amazon Basics 2-Ply Soft Toilet Paper, 30 Rolls',
      asin: 'B095CN96JS',
      pack: '30 rolls, 350 sheets each (10,500 sheets), septic safe',
      good: ['350 sheets per roll, far more than a Charmin mega roll', 'Septic safe, per the listing', 'Often about 20 cents per 100 sheets'],
      watch: ['Firmer and thinner than Charmin Ultra Soft', 'A 30-roll box needs storage space'],
    },
    unit: 'per 100 sheets',
    cost: { brand: 'about $0.42', budget: 'about $0.20', note: 'Worked out from recent Amazon prices: Charmin Ultra Soft 12 mega rolls of 208 sheets at $10.43, and Amazon Basics 30 rolls of 350 sheets at $21.42. Sheets are the fairest unit because each brand defines its own "regular roll".' },
    quality: [
      ['Softness', 'Very soft, cushiony', 'Soft enough, but plainer'],
      ['Thickness', 'Thick 2-ply', 'Thinner 2-ply'],
      ['Roll size', 'About 208 to 224 sheets', '350 sheets'],
      ['Septic safe', 'Yes', 'Yes, per the listing'],
    ],
    switchIf: ['You buy in bulk for a family', 'You care more about cost and fewer roll changes than plushness', 'You have a septic system and want a listed septic-safe roll'],
    stayIf: ['Someone in the house finds thinner paper rough', 'You only buy small packs and Charmin is on sale'],
    tips: ['Compare by sheets, not rolls. Brands quote "regular roll" counts that do not match each other.', 'Try a 6-roll pack of Amazon Basics before committing to 30 rolls.', 'Keep Charmin for the guest bathroom if softness matters to you.'],
    faqs: [
      { q: 'What toilet paper is closest to Charmin but cheaper?', a: 'Amazon Basics 2-Ply is the easiest swap on Amazon. It is not as plush, but it costs about half as much per sheet and each roll holds about 350 sheets.' },
      { q: 'Is Amazon Basics toilet paper septic safe?', a: 'The listing says it is septic safe. As with any brand, use a reasonable amount per flush.' },
      { q: 'Why does Charmin say 12 mega rolls equal 48 regular rolls?', a: 'That is Charmin’s own comparison to its regular roll. Count sheets on the package to compare brands fairly.' },
    ],
    sources: [
      { label: 'Amazon Basics 2-Ply Soft, 30 rolls listing', url: 'https://www.amazon.com/dp/B095CN96JS' },
      { label: 'Charmin Ultra Soft, 12 mega rolls listing', url: 'https://www.amazon.com/dp/B0FFPF97RV' },
    ],
  },
  {
    slug: 'tide-pods',
    label: 'Tide PODS',
    category: 'Laundry',
    title: 'Cheaper Alternative to Tide PODS: Worth Switching?',
    h1: 'The cheaper alternative to Tide PODS',
    description: 'Amazon Basics 3-in-1 laundry pacs vs Tide PODS: the same 81-count tub for roughly half the cost per load. Where Tide still earns its price.',
    published: '2026-12-23',
    updated: '2026-12-23',
    verdict: 'For everyday loads, Amazon Basics 3-in-1 pacs clean well enough and cost roughly half as much per load. Tide is still the better choice for heavy stains like grass, grease and food on kids’ clothes.',
    savings: 'Roughly 40 to 55% less per load',
    qualityGap: 'Depends on the job',
    brand: {
      role: 'Name brand',
      name: 'Tide PODS 3-in-1 Laundry Detergent Pacs, Original, 81 Count',
      asin: 'B00VRAFLII',
      pack: '81 pacs, HE compatible',
      good: ['The stain-removal benchmark in independent detergent tests', 'Works in cold water', 'Detergent, stain remover and brightener in one pac'],
      watch: ['About 17 to 25 cents per load', 'Strong scent; free and gentle version costs the same'],
    },
    budget: {
      role: 'Cheaper pick',
      name: 'Amazon Basics Laundry Detergent Pacs, 3-in-1, Original Scent, 81 Count',
      asin: 'B0DJCJ4XN7',
      pack: '81 pacs, HE compatible, works in all temperatures (per the listing)',
      good: ['Same 81-count size, so it is a straight swap', 'Three-chamber pac like Tide PODS', 'Amazon Basics pacs have run about 10 to 11 cents a pod in recent deals'],
      watch: ['Less proven on tough, set-in stains', 'Pre-treat stains to get the most from it'],
    },
    unit: 'per load',
    cost: { brand: 'about $0.17 to $0.25', budget: 'about $0.10 to $0.12', note: 'Worked out from recent Amazon prices: Tide PODS 81 count at $13.98 to $20.24, and Amazon Basics pacs at $11.85 to $13.23 for 120 count. The 81-count 3-in-1 tub can price a little higher per pod than the 120-count tub.' },
    quality: [
      ['Everyday dirt and odor', 'Excellent', 'Good'],
      ['Tough stains (grass, grease, food)', 'Excellent', 'Fair without pre-treating'],
      ['Cold water', 'Yes', 'Yes, per the listing'],
      ['Scent', 'Strong Original scent', 'Lighter Original scent'],
    ],
    switchIf: ['Most of your laundry is lightly worn clothes, towels and sheets', 'You do more than five loads a week; the savings add up fast', 'You are willing to pre-treat the odd stain'],
    stayIf: ['You wash muddy sports uniforms or work clothes', 'You have young kids and lots of food stains', 'You only do a load or two a week, so the savings are small'],
    tips: ['Split the jobs: Tide for the stain-heavy load, the cheaper pac for everything else.', 'One pac per load is enough for normal loads in HE machines; do not add a second.', 'Keep pacs sealed and away from children. All laundry pacs carry this warning.'],
    faqs: [
      { q: 'Is there a cheaper laundry pod as good as Tide?', a: 'For everyday loads, Amazon Basics 3-in-1 pacs are close enough for most people at about half the cost per load. On tough stains, Tide still does better.' },
      { q: 'Are Amazon Basics laundry pacs HE compatible?', a: 'Yes, the listing says they are HE compatible and work in all water temperatures.' },
      { q: 'How much does switching from Tide PODS save in a year?', a: 'At about 8 to 12 cents saved per load, a household doing 7 loads a week saves roughly $30 to $45 a year.' },
    ],
    sources: [
      { label: 'Tide PODS 81 count listing', url: 'https://www.amazon.com/dp/B00VRAFLII' },
      { label: 'Amazon Basics 3-in-1 pacs, 81 count listing', url: 'https://www.amazon.com/dp/B0DJCJ4XN7' },
    ],
  },
  {
    slug: 'duracell-aa-batteries',
    label: 'Duracell AA batteries',
    category: 'Household',
    title: 'Cheaper Alternative to Duracell AA Batteries (2026)',
    h1: 'The cheaper alternative to Duracell AA batteries',
    description: 'Amazon Basics AA vs Duracell Coppertop: about 20 to 30 cents per battery instead of 47 to 78 cents. Which devices are fine with the cheaper AA.',
    published: '2026-12-23',
    updated: '2026-12-23',
    verdict: 'Use Amazon Basics AA batteries in remotes, clocks, mice and toys, where they cost about half as much per battery. For high-drain gear, Duracell holds power more steadily, and rechargeables are the cheapest of all.',
    savings: 'About 45 to 60% less per battery',
    qualityGap: 'Depends on the job',
    brand: {
      role: 'Name brand',
      name: 'Duracell Coppertop AA Batteries, 24 Count',
      asin: 'B0035LCFNQ',
      pack: '24 AA alkaline batteries, 12-year shelf life (per the listing)',
      good: ['Steady output in high-drain devices', '12-year shelf life', 'Easy to find everywhere'],
      watch: ['About 47 to 78 cents per battery', 'Overkill for remotes and clocks'],
    },
    budget: {
      role: 'Cheaper pick',
      name: 'Amazon Basics AA High-Performance Alkaline Batteries, 48 Count',
      asin: 'B00MNV8E0C',
      pack: '48 AA alkaline batteries, 10-year shelf life (per the listing)',
      good: ['Often 21 to 31 cents per battery', 'Twice the batteries in one box', 'Fine for low-drain devices'],
      watch: ['Users report shorter life in high-drain gear', '10-year shelf life versus 12 for Duracell'],
    },
    unit: 'per battery',
    cost: { brand: 'about $0.47 to $0.78', budget: 'about $0.21 to $0.31', note: 'Worked out from recent Amazon prices: Duracell Coppertop AA 24 count at $11.27 (Subscribe & Save) to $18.64, and Amazon Basics AA 48 count at $10.14 to $14.99.' },
    quality: [
      ['Remotes, clocks, wall thermostats', 'Excellent', 'Excellent'],
      ['Wireless mice and keyboards', 'Excellent', 'Good; some users replace them sooner'],
      ['High-drain (cameras, motorized toys)', 'Very good', 'Fair'],
      ['Shelf life', '12 years', '10 years'],
    ],
    switchIf: ['Most of your AAs go into remotes, clocks and small toys', 'You buy AAs for a classroom, office or big family', 'You keep a drawer of spares'],
    stayIf: ['You power high-drain gear and hate mid-use swaps', 'A device maker specifies a battery type; follow the manual'],
    tips: ['For game controllers and cameras, rechargeable AAs beat both on cost after a few charges.', 'Store spares in a cool, dry place and remove batteries from gear you will not use for months.', 'Mixing old and new or different brands in one device can cause leaks. Swap a full set at once.'],
    faqs: [
      { q: 'Are Amazon Basics AA batteries as good as Duracell?', a: 'In low-drain devices like remotes and clocks, users report little difference. In high-drain gear, Duracell tends to last longer, so the cheaper battery suits most but not all uses.' },
      { q: 'What is the cheapest AA battery that is still good?', a: 'Amazon Basics AA in the 48-pack is one of the lowest cost per battery on Amazon, often 21 to 31 cents. Buying 100-packs can push that lower.' },
      { q: 'Do Amazon Basics batteries leak?', a: 'Any alkaline battery can leak, especially when left in a device for a long time. Remove batteries from gear you are storing.' },
    ],
    sources: [
      { label: 'SlashGear: Amazon Basics batteries vs Duracell', url: 'https://www.slashgear.com/1914589/amazon-basics-batteries-vs-duracell-compared' },
      { label: 'Amazon Basics AA 48 count listing', url: 'https://www.amazon.com/dp/B00MNV8E0C' },
      { label: 'Duracell Coppertop AA 24 count listing', url: 'https://www.amazon.com/dp/B0035LCFNQ' },
    ],
  },
  {
    slug: 'dove-body-wash',
    label: 'Dove body wash',
    category: 'Personal care',
    title: 'Cheaper Alternative to Dove Body Wash (2026)',
    h1: 'The cheaper alternative to Dove Deep Moisture body wash',
    description: 'Amazon Basics Shea Butter & Oatmeal vs Dove Deep Moisture: cheaper per ounce than a single Dove bottle, but a Dove 4-pack nearly closes the gap.',
    published: '2026-12-23',
    updated: '2026-12-23',
    verdict: 'If you buy Dove one bottle at a time, Amazon Basics Shea Butter & Oatmeal is the cheaper creamy wash. If you already buy Dove in a 4-pack with Subscribe & Save, the savings are small and you may not want to switch.',
    savings: 'Up to about 40% less than a single Dove bottle',
    qualityGap: 'Small',
    brand: {
      role: 'Name brand',
      name: 'Dove Deep Moisture Body Wash, 22 oz',
      asin: 'B000ESQQJM',
      pack: '22 fl oz bottle; also sold in 4-packs and 30.6 oz pump bottles',
      good: ['Rich, creamy lather that does not leave skin tight', 'Gentle on dry skin', 'Multi-packs bring the price per ounce down a lot'],
      watch: ['Single bottles cost noticeably more per ounce', 'Has fragrance'],
    },
    budget: {
      role: 'Cheaper pick',
      name: 'Amazon Basics Shea Butter & Oatmeal Body Wash, 24 oz',
      asin: 'B09HHD9X4B',
      pack: '24 fl oz bottle, hypoallergenic (per the listing)',
      good: ['Creamy shea butter and oatmeal formula', 'Two more ounces per bottle than Dove’s 22 oz', 'Often about 16 cents an ounce'],
      watch: ['Lighter lather', 'Different ingredients; patch test if your skin reacts easily'],
    },
    unit: 'per ounce',
    cost: { brand: 'about $0.14 to $0.16 in a 4-pack; $0.19 to $0.29 for a pump bottle', budget: 'about $0.16 to $0.18', note: 'Worked out from recent Amazon prices: Dove Deep Moisture 4 x 22 oz at $12.20 to $13.75, Dove 30.6 oz pump at $5.80 to $8.87, Amazon Basics Shea Butter & Oatmeal 24 oz at $3.90, and Amazon Basics men’s 18 oz at $3.15.' },
    quality: [
      ['Lather', 'Rich and creamy', 'Creamy but lighter'],
      ['After-feel on dry skin', 'Soft, not tight', 'Soft; slightly less moisturizing'],
      ['Scent', 'Classic Dove', 'Mild'],
      ['Best value pack', '4-pack with Subscribe & Save', 'Single 24 oz bottle'],
    ],
    switchIf: ['You buy Dove one bottle at a time', 'You want a creamy wash without paying for the brand', 'You are not tied to the Dove scent'],
    stayIf: ['You already buy the Dove 4-pack on Subscribe & Save', 'Your skin does well with Dove and reacts to new products'],
    tips: ['Check the price per ounce on the listing; Dove multi-packs often beat single store-brand bottles.', 'A pouf or washcloth stretches any body wash further.', 'Patch test a new wash on your arm for a few days if your skin is sensitive.'],
    faqs: [
      { q: 'What is a cheaper alternative to Dove body wash?', a: 'Amazon Basics Shea Butter & Oatmeal Body Wash is a creamy wash at about 16 cents an ounce, cheaper than a single bottle of Dove Deep Moisture.' },
      { q: 'Is the Dove 4-pack cheaper than store brand?', a: 'Often it is close. At recent Subscribe & Save prices, a Dove 4-pack worked out to about 14 to 16 cents an ounce, about the same as Amazon Basics.' },
      { q: 'Is Amazon Basics body wash good for sensitive skin?', a: 'The Shea Butter & Oatmeal listing says it is hypoallergenic. Amazon Basics also sells an unscented sensitive-skin version. Ingredients differ from Dove, so patch test first.' },
    ],
    sources: [
      { label: 'Dove Deep Moisture 22 oz listing', url: 'https://www.amazon.com/dp/B000ESQQJM' },
      { label: 'Amazon Basics Shea Butter & Oatmeal 24 oz listing', url: 'https://www.amazon.com/dp/B09HHD9X4B' },
    ],
  },
  {
    slug: 'glad-forceflex-trash-bags',
    label: 'Glad ForceFlex trash bags',
    category: 'Kitchen',
    title: 'Cheaper Alternative to Glad ForceFlex Trash Bags',
    h1: 'The cheaper alternative to Glad ForceFlex trash bags',
    description: 'Amazon Basics Flextra vs Glad ForceFlex 13-gallon bags: both stretch, the store brand costs about a third less per bag. When Glad is still worth it.',
    published: '2026-12-24',
    updated: '2026-12-24',
    verdict: 'Amazon Basics Flextra 13-gallon bags stretch like ForceFlex and cost about a third less per bag. Most kitchens will not notice the difference; heavy, sharp or wet trash is where Glad still earns its price.',
    savings: 'About 30 to 40% less per bag',
    qualityGap: 'Small',
    brand: {
      role: 'Name brand',
      name: 'Glad ForceFlex Tall Kitchen Drawstring Trash Bags, 13 Gallon, 110 Count',
      asin: 'B00FQT4LX2',
      pack: '110 bags, 13 gallon, Fresh Clean scent',
      good: ['Stretchy ribbed plastic that resists punctures', 'Strong drawstring that rarely snaps', 'Odor-control and unscented versions'],
      watch: ['About 11 to 16 cents per bag', 'Scented versions can be strong'],
    },
    budget: {
      role: 'Cheaper pick',
      name: 'Amazon Basics Flextra Tall Kitchen Drawstring Trash Bags, 13 Gallon, 120 Count',
      asin: 'B092VPGJB9',
      pack: '120 bags, 13 gallon',
      good: ['Stretchy Flextra plastic, built to compete with ForceFlex', 'Ten more bags per box', 'Often 7 to 10 cents per bag'],
      watch: ['Slightly easier to puncture with sharp trash', 'Fewer scent and odor-control choices'],
    },
    unit: 'per bag',
    cost: { brand: 'about $0.11 to $0.16', budget: 'about $0.07 to $0.10', note: 'Worked out from recent Amazon prices: Glad ForceFlex 13-gallon 110 count at $11.68 to $17.99, and Amazon Basics Flextra 13-gallon 120 count at $8.21 to $12.05.' },
    quality: [
      ['Stretch', 'Excellent', 'Very good'],
      ['Puncture resistance', 'Very good', 'Good'],
      ['Drawstring', 'Strong', 'Good'],
      ['Odor control options', 'Many (OdorShield, Febreze, unscented)', 'Scented or unscented'],
    ],
    switchIf: ['Your kitchen trash is mostly food scraps and packaging', 'You take the trash out before it gets heavy', 'You go through a bag a day'],
    stayIf: ['You throw out broken glass, bones or sharp packaging often', 'You overfill bags and drag them to the curb', 'You rely on odor-control bags'],
    tips: ['Do not overfill. Even the strongest bag tears when the drawstring is pulled over a heaped can.', 'Put sharp trash in a cereal box before it goes in the bag.', 'Check the can size: some 13-gallon bags run tight on wide cans.'],
    faqs: [
      { q: 'Are Amazon Basics trash bags as good as Glad ForceFlex?', a: 'For everyday kitchen trash, close. Both are stretchy. Glad holds up a little better against sharp or very heavy loads.' },
      { q: 'What is the cheapest good 13-gallon trash bag on Amazon?', a: 'Amazon Basics Flextra in the 120-count box is one of the lowest cost per bag, often 7 to 10 cents with Subscribe & Save.' },
      { q: 'Do Amazon Basics bags fit a standard 13-gallon can?', a: 'They are sized for standard 13-gallon kitchen cans. Extra-wide or step cans may need a 13 to 16 gallon size.' },
    ],
    sources: [
      { label: 'Glad ForceFlex 13 gallon, 110 count listing', url: 'https://www.amazon.com/dp/B00FQT4LX2' },
      { label: 'Amazon Basics Flextra 13 gallon, 120 count listing', url: 'https://www.amazon.com/dp/B092VPGJB9' },
    ],
  },
  {
    slug: 'brita-water-filters',
    label: 'Brita water filters',
    category: 'Kitchen',
    title: 'Cheaper Alternative to Brita Filters: Does It Save?',
    h1: 'The cheaper alternative to Brita pitcher filters',
    description: 'Amazon Basics Brita-compatible filters vs Brita Standard: the savings per filter are small, and Brita Elite pitchers need their own filter. What to buy.',
    published: '2026-12-24',
    updated: '2026-12-24',
    verdict: 'Amazon Basics filters fit Brita Standard pitchers and are usually a little cheaper per filter, but a Brita 6-pack on sale often closes the gap. Buy whichever costs less per filter that day, and do not buy either for a Brita Elite pitcher.',
    savings: 'Usually 0 to 25% less per filter',
    qualityGap: 'Small',
    brand: {
      role: 'Name brand',
      name: 'Brita Standard Pitcher Replacement Filters, 3-Pack',
      asin: 'B01BDVG9KY',
      pack: '3 standard filters; each lasts about 2 months or 40 gallons',
      good: ['Made for Brita Standard pitchers and dispensers', 'Reduces chlorine taste and odor', 'Big multi-packs go on sale often'],
      watch: ['Single 3-packs cost more per filter than 6-packs', 'Does not fit Brita Elite or stream pitchers'],
    },
    budget: {
      role: 'Cheaper pick',
      name: 'Amazon Basics Enhanced Replacement Water Filters, Brita Compatible, 3-Pack',
      asin: 'B07YT16TMS',
      pack: '3 filters, about a 6-month supply; WQA and NSF certified per the listing',
      good: ['Fits Brita Standard pitchers, per the listing', 'Certified by WQA and NSF, per the listing', 'Usually a bit cheaper per filter'],
      watch: ['Savings are small next to a Brita 6-pack on sale', 'Check which contaminants each filter is certified for'],
    },
    unit: 'per filter',
    cost: { brand: 'about $2.80 to $3.40 in a 6-pack deal; about $6 in a 3-pack', budget: 'about $3.30 per filter', note: 'Worked out from recent Amazon deal prices on the Brita Standard 6-pack ($16.78 to $20.30) and a published price check that found Brita 3-packs at about $18 and Amazon Basics 3-packs at about $10.' },
    quality: [
      ['Fit in Brita Standard pitchers', 'Yes', 'Yes, per the listing'],
      ['Chlorine taste and odor', 'Reduces', 'Reduces'],
      ['Filter life', 'About 40 gallons or 2 months', 'About 40 gallons or 2 months'],
      ['Fits Brita Elite pitchers', 'No (Elite needs its own filter)', 'No'],
    ],
    switchIf: ['You buy Brita filters three at a time', 'You want a certified filter at a slightly lower price', 'You use a Brita Standard pitcher or dispenser'],
    stayIf: ['You can get the Brita 6-pack on sale', 'You use a Brita Elite (formerly Longlast) or stream pitcher; these need Brita’s own filter'],
    tips: ['Compare per filter, and remember both last about two months.', 'Soak and flush a new filter as the box says before the first use.', 'If you care about lead, check the filter’s certification list; standard filters are mainly for taste and odor.'],
    faqs: [
      { q: 'Are Amazon Basics filters as good as Brita?', a: 'For taste and odor, they do the same job. Each carries its own certifications, so check the list on the box if you are filtering for a specific contaminant.' },
      { q: 'Do Amazon Basics filters fit Brita pitchers?', a: 'They fit Brita Standard pitchers and dispensers, per the listing. They do not fit Brita Elite or stream pitchers.' },
      { q: 'What is the cheapest way to buy Brita filters?', a: 'The 6-pack with Subscribe & Save usually gives the lowest price per filter, often under $3.50.' },
    ],
    sources: [
      { label: 'Brita Standard filters, 3-pack listing', url: 'https://www.amazon.com/dp/B01BDVG9KY' },
      { label: 'Amazon Basics Enhanced filters, 3-pack listing', url: 'https://www.amazon.com/dp/B07YT16TMS' },
      { label: 'Yahoo price check: Amazon vs Brita pitcher filters', url: 'https://shopping.yahoo.com/home-garden/kitchen/article/we-compared-prices-and-at-4-a-pop-amazons-water-pitcher-filters-are-a-better-deal-than-britas-130030648.html' },
    ],
  },
  {
    slug: 'pampers-diapers',
    label: 'Pampers diapers',
    category: 'Baby',
    title: 'Cheaper Alternative to Pampers Swaddlers Diapers',
    h1: 'The cheaper alternative to Pampers Swaddlers diapers',
    description: 'Mama Bear Gentle Touch vs Pampers Swaddlers: about half the price per diaper. How they compare on softness and leaks, and when to keep Pampers.',
    published: '2026-12-24',
    updated: '2026-12-24',
    verdict: 'Mama Bear Gentle Touch, Amazon’s own diaper, has often cost about half as much per diaper as Pampers Swaddlers. Many parents use it for daytime and keep Pampers or an overnight diaper for nights.',
    savings: 'About 40 to 55% less per diaper',
    qualityGap: 'Noticeable',
    brand: {
      role: 'Name brand',
      name: 'Pampers Swaddlers Diapers, Size 3, 168 Count',
      asin: 'B08QY6HT97',
      pack: '168 diapers, size 3 (13 to 26 lbs); fragrance free, hypoallergenic per the listing',
      good: ['Very soft liner', 'Wetness indicator', 'Strong record against leaks'],
      watch: ['Costs about twice as much per diaper as store brands', 'Big boxes are the only way to get a fair price per diaper'],
    },
    budget: {
      role: 'Cheaper pick',
      name: 'Mama Bear Gentle Touch Diapers, Size 3, 168 Count',
      asin: 'B07SYCRR58',
      pack: '168 diapers, size 3 (4 packs of 42); fragrance free, with wetness indicator per the listing',
      good: ['Often about half the price per diaper', 'Fragrance free with a wetness indicator', 'Often discounted further with Subscribe & Save'],
      watch: ['Less soft than Swaddlers', 'Some parents report more overnight leaks'],
    },
    unit: 'per diaper',
    cost: { brand: 'about $0.21 or more', budget: 'about $0.09 or more', note: 'Worked out from Amazon deal prices: Pampers Swaddlers size 3 168 count at about $36 and up, and Mama Bear Gentle Touch size 3 168 count at about $14.30 to $14.40 (two boxes for $28.57). Diaper prices have risen over time, so check the price per diaper on the listing.' },
    quality: [
      ['Softness', 'Excellent', 'Good'],
      ['Daytime leaks', 'Very good', 'Good'],
      ['Overnight', 'Good; overnight version is better', 'Fair; consider an overnight diaper'],
      ['Wetness indicator', 'Yes', 'Yes'],
    ],
    switchIf: ['Your baby goes through 6 to 10 diapers a day', 'Daytime leaks are not a problem', 'You want to try a cheaper diaper with a wetness indicator'],
    stayIf: ['Your baby has sensitive skin that does well on Pampers', 'You have frequent leaks or blowouts', 'It is for nights and you do not want to risk it'],
    tips: ['Buy one small pack first; fit matters more than brand.', 'Size up if you see red marks or leaks at the legs.', 'Use the cheaper diaper in the daytime and a name-brand or overnight diaper at night.'],
    faqs: [
      { q: 'Are Mama Bear diapers as good as Pampers?', a: 'Not quite as soft, and some parents see more overnight leaks. For daytime use, many families find them good enough at about half the cost.' },
      { q: 'What is the cheapest decent diaper on Amazon?', a: 'Mama Bear Gentle Touch is usually among the lowest cost per diaper on Amazon, and Subscribe & Save brings it lower.' },
      { q: 'How much can I save switching from Pampers?', a: 'At about 10 to 15 cents saved per diaper and around 200 diapers a month, roughly $20 to $30 a month.' },
    ],
    sources: [
      { label: 'Pampers Swaddlers size 3, 168 count listing', url: 'https://www.amazon.com/dp/B08QY6HT97' },
      { label: 'Mama Bear Gentle Touch size 3, 168 count listing', url: 'https://www.amazon.com/dp/B07SYCRR58' },
    ],
  },
  {
    slug: 'cascade-dishwasher-pods',
    label: 'Cascade dishwasher pods',
    category: 'Kitchen',
    title: 'Cheaper Alternative to Cascade Platinum Pods (2026)',
    h1: 'The cheaper alternative to Cascade Platinum dishwasher pods',
    description: 'Amazon Basics Triple Action dishwasher pacs vs Cascade Platinum Plus: about half the cost per load. Fine for rinsed dishes; Cascade wins on baked-on food.',
    published: '2026-12-24',
    updated: '2026-12-24',
    verdict: 'If you rinse or scrape dishes before loading, Amazon Basics Triple Action pacs do the job for about half the cost per load. If you load dishes with dried or baked-on food, Cascade Platinum Plus is worth paying for.',
    savings: 'About 45 to 55% less per load',
    qualityGap: 'Depends on the job',
    brand: {
      role: 'Name brand',
      name: 'Cascade Platinum Plus ActionPacs, Fresh, 62 Count',
      asin: 'B0BS5H2VNB',
      pack: '62 pacs',
      good: ['Strong on dried and baked-on food', 'Fewer spots and less film on glasses', 'Works well without pre-rinsing'],
      watch: ['About 21 to 27 cents per load', 'You pay for power you may not need with rinsed dishes'],
    },
    budget: {
      role: 'Cheaper pick',
      name: 'Amazon Basics Triple Action Dishwasher Pacs, Fresh Scent, 90 Count',
      asin: 'B09M7FZ7KJ',
      pack: '90 pacs (previously sold as Presto!)',
      good: ['Often 11 to 14 cents per load', '90 loads per tub', 'Good on everyday, lightly soiled loads'],
      watch: ['Weaker on dried or baked-on food', 'More spots in hard water without rinse aid'],
    },
    unit: 'per load',
    cost: { brand: 'about $0.21 to $0.27', budget: 'about $0.11 to $0.14', note: 'Worked out from recent Amazon prices: Cascade Platinum Plus 62 count at $12.96 to $16.99, and Amazon Basics (Presto!) Triple Action 90 count at $9.79 to $12.23.' },
    quality: [
      ['Everyday rinsed dishes', 'Excellent', 'Good'],
      ['Dried or baked-on food', 'Excellent', 'Fair'],
      ['Spots and film on glasses', 'Very good', 'Fair without rinse aid'],
      ['Loads per tub', '62', '90'],
    ],
    switchIf: ['You scrape or rinse dishes before loading', 'You run the dishwasher every day', 'You already use rinse aid'],
    stayIf: ['You load dishes with dried-on food and no rinse', 'You have hard water and hate spotty glasses', 'You run it only a few times a week, so savings are small'],
    tips: ['Add rinse aid; it does more for spotty glasses than a pricier pod.', 'Clean the filter at the bottom of the dishwasher every month or so.', 'Keep a few Cascade pods for lasagna and roasting-pan nights.'],
    faqs: [
      { q: 'Is there a cheaper dishwasher pod as good as Cascade Platinum?', a: 'Not on baked-on food. For rinsed or lightly soiled dishes, Amazon Basics Triple Action pacs get close at about half the price per load.' },
      { q: 'Are Amazon Basics dishwasher pacs the same as Presto?', a: 'Yes. Amazon renamed its Presto! line to Amazon Basics; the listing notes it was previously Presto!.' },
      { q: 'How much does switching save in a year?', a: 'At about 10 to 13 cents saved per load and one load a day, roughly $35 to $45 a year.' },
    ],
    sources: [
      { label: 'Cascade Platinum Plus 62 count listing', url: 'https://www.amazon.com/dp/B0BS5H2VNB' },
      { label: 'Amazon Basics Triple Action 90 count listing', url: 'https://www.amazon.com/dp/B09M7FZ7KJ' },
    ],
  },
  {
    slug: 'ziploc-storage-bags',
    label: 'Ziploc storage bags',
    category: 'Kitchen',
    title: 'Cheaper Alternative to Ziploc Gallon Bags (2026)',
    h1: 'The cheaper alternative to Ziploc gallon storage bags',
    description: 'Amazon Basics gallon storage bags vs Ziploc: about half the price per bag with a double zipper. Where Ziploc’s Grip n Seal is still nicer to use.',
    published: '2026-12-24',
    updated: '2026-12-24',
    verdict: 'Amazon Basics gallon storage bags cost about half as much per bag and seal fine for leftovers, snacks and pantry storage. Ziploc closes more easily and feels sturdier; for the freezer, buy freezer bags from either brand.',
    savings: 'About 45 to 60% less per bag',
    qualityGap: 'Small',
    brand: {
      role: 'Name brand',
      name: 'Ziploc Gallon Storage Bags, Grip n Seal, 38 Count, Pack of 3',
      asin: 'B01FXMDDCG',
      pack: '114 gallon storage bags',
      good: ['Grip n Seal zipper is easy to close', 'Sturdy plastic', 'Widely trusted for leak-free seals'],
      watch: ['About 10 to 12 cents per bag', 'Storage bags are not freezer bags'],
    },
    budget: {
      role: 'Cheaper pick',
      name: 'Amazon Basics Gallon Food Storage Bags, 120 Count',
      asin: 'B093WMWKBP',
      pack: '120 gallon bags, double zipper, stand-and-fill base (per the listing)',
      good: ['Often 4 to 6 cents per bag', 'Double zipper', 'Stand-and-fill base makes filling easier'],
      watch: ['Thinner plastic', 'Zipper takes a firmer press to close fully'],
    },
    unit: 'per bag',
    cost: { brand: 'about $0.10 to $0.12', budget: 'about $0.04 to $0.06', note: 'Worked out from recent Amazon prices: Ziploc gallon storage bags at $12.21 to $14.34 for 120, and Amazon Basics gallon storage bags at $4.85 to $7.27 for 120.' },
    quality: [
      ['Seal', 'Excellent, easy to close', 'Good; press along the whole zipper'],
      ['Thickness', 'Sturdier', 'Thinner'],
      ['Freezer use', 'Use Ziploc freezer bags', 'Use Amazon Basics freezer bags'],
      ['Ease of filling', 'Good', 'Good; stands up to fill'],
    ],
    switchIf: ['You use bags for leftovers, snacks, lunches and pantry items', 'You go through a box a month', 'You do not need a heavy-duty bag'],
    stayIf: ['You store liquids like marinades and soups', 'You reuse bags many times', 'You have trouble pressing a zipper shut'],
    tips: ['Use freezer bags, not storage bags, for anything going in the freezer for more than a few days.', 'Run a finger along the whole zipper and check for a full seal before storing liquids.', 'Quart and sandwich sizes save even more per bag when you do not need a gallon.'],
    faqs: [
      { q: 'Are Amazon Basics storage bags as good as Ziploc?', a: 'For everyday dry storage, yes for most people. Ziploc is thicker and easier to seal, which matters more for liquids.' },
      { q: 'Can I freeze food in Amazon Basics storage bags?', a: 'For a short time. For longer freezer storage, Amazon Basics and Ziploc both sell thicker freezer bags.' },
      { q: 'What is the cheapest gallon zipper bag on Amazon?', a: 'Amazon Basics gallon bags in the 120 count are usually among the cheapest, often 4 to 6 cents a bag.' },
    ],
    sources: [
      { label: 'Ziploc gallon storage bags, 114 count listing', url: 'https://www.amazon.com/dp/B01FXMDDCG' },
      { label: 'Amazon Basics gallon storage bags, 120 count listing', url: 'https://www.amazon.com/dp/B093WMWKBP' },
    ],
  },
]

/** The other everyday staples on the list, in the order they are scheduled. */
export const upcomingSwaps: string[] = [
  'Pampers and Huggies baby wipes',
  'Clorox disinfecting wipes',
  'Gillette Fusion razors',
  'Starbucks K-Cups',
  'Kleenex tissues',
  'Swiffer WetJet pads',
  'Bounce dryer sheets',
  'Advil ibuprofen',
  'Listerine mouthwash',
  'Q-tips cotton swabs',
]

export function getSwap(slug: string) {
  return swaps.find(s => s.slug === slug)
}

export function swapPath(slug: string) {
  return `${CHEAPER_ALTERNATIVES_PATH}/${slug}`
}
