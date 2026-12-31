import { buyingGuides } from './buying-guide-data'
import { coffeeComparisonArticles, wfhComparisonArticles } from './comparison-html-articles'

// Existing article destinations, grouped by the decision each guide helps resolve.
export const shopperHubDirectory = {
  "coffee": [
    {
      "id": "fit",
      "title": "Counter space and accessory fit",
      "note": "Measure the cabinet opening and drip tray, then match accessories to the exact machine.",
      "items": [
        {
          "href": "/coffee/best-espresso-grinders-gaggia-classic-pro",
          "title": "Best grinders for the Gaggia Classic Pro"
        },
        {
          "href": "/coffee/best-bottomless-portafilters-gaggia-classic-pro",
          "title": "Bottomless handles by Gaggia year"
        },
        {
          "href": "/coffee/best-espresso-grinders-for-breville-bambino",
          "title": "Best grinders for the Breville Bambino"
        },
        {
          "href": "/coffee/best-low-profile-espresso-scales",
          "title": "Which coffee scale fits under your espresso machine?"
        },
        {
          "href": "/coffee/best-coffee-makers-for-low-cabinets",
          "title": "Coffee makers for low cabinets"
        },
        {
          "href": "/coffee/complete-small-kitchen-home-coffee-bar-setup",
          "title": "Small espresso station layouts to scale"
        },
        {
          "href": "/coffee/what-to-buy-with-your-breville-bambino-plus",
          "title": "Bambino Plus accessories: box vs kit"
        },
        {
          "href": "/coffee/best-gaggia-classic-pro-upgrades",
          "title": "Gaggia Classic upgrades by model year"
        }
      ]
    },
    {
      "id": "espresso",
      "title": "Espresso machines and grinders",
      "note": "Compare the steps for grinding, pulling a shot, steaming milk, and cleaning up.",
      "items": [
        {
          "href": "/coffee/best-used-breville-espresso-machines-ebay",
          "title": "Best Used Breville Espresso Machines on eBay in 2026"
        },
        {
          "href": "/coffee/breville-bambino-plus-vs-gaggia-classic-pro",
          "title": "Breville Bambino Plus vs Gaggia Classic Pro"
        },
        {
          "href": "/coffee/breville-barista-express-vs-delonghi-la-specialista",
          "title": "Barista Express vs La Specialista models"
        },
        {
          "href": "/coffee/baratza-encore-esp-vs-fellow-opus-2",
          "title": "Encore ESP vs Opus 2"
        }
      ]
    },
    {
      "id": "brewing",
      "title": "Filter coffee, manual brewing, and scales",
      "note": "Choose for your usual batch size, preferred brewing method, and willingness to grind by hand.",
      "items": [
        {
          "href": "/coffee/best-burr-grinders-french-press-cold-brew",
          "title": "Grinders for cold brew by batch size"
        },
        {
          "href": "/coffee/1zpresso-jx-pro-vs-comandante-c40",
          "title": "JX-Pro replacements and the C40"
        },
        {
          "href": "/coffee/timemore-chestnut-c3-vs-kingrinder-k6",
          "title": "Timemore Chestnut C3 vs Kingrinder K6"
        },
        {
          "href": "/coffee/fellow-stagg-ekg-vs-cosori-gooseneck",
          "title": "Fellow Stagg EKG vs Cosori Gooseneck Kettle"
        },
        {
          "href": "/coffee/hario-v60-vs-chemex-classic",
          "title": "Hario V60 vs Chemex"
        },
        {
          "href": "/coffee/aeropress-original-vs-aeropress-premium",
          "title": "AeroPress Original vs AeroPress Premium"
        },
        {
          "href": "/coffee/baratza-virtuoso-plus-vs-fellow-ode-gen-2",
          "title": "Baratza Virtuoso+ vs Fellow Ode Gen 2"
        },
        {
          "href": "/coffee/acaia-lunar-vs-timemore-black-mirror-nano",
          "title": "Acaia Lunar vs Timemore Black Mirror Nano"
        }
      ]
    },
    {
      "id": "used",
      "title": "Vintage and used equipment",
      "note": "Check condition, missing parts, and repair plans before comparing the asking price.",
      "items": [
        {
          "href": "/coffee/best-vintage-coffee-grinders-ebay",
          "title": "Best Vintage Coffee Grinders on eBay"
        }
      ]
    }
  ],
  "wfh": [
    {
      "id": "displays",
      "title": "Screens, docks, and video calls",
      "note": "Start with the exact laptop, screen connections, available desk depth, and where each light can sit.",
      "items": [
        {
          "href": "/wfh/best-monitor-arms-for-shallow-desks",
          "title": "Best Monitor Arms for Shallow Desks Against a Wall"
        },
        {
          "href": "/wfh/best-usb-c-docks-for-two-monitors",
          "title": "USB-C docks for two monitors"
        },
        {
          "href": "/wfh/best-video-call-lighting-for-glasses",
          "title": "Where to put a light so glasses don't glare"
        },
        {
          "href": "/wfh/standing-desk-setup-for-dual-monitor-ultrawide-workflow",
          "title": "Standing desk cable length and weight"
        },
        {
          "href": "/wfh/ergotron-lx-vs-amazon-basics-monitor-arm",
          "title": "Ergotron LX vs Amazon Basics Monitor Arm"
        },
        {
          "href": "/wfh/best-portable-monitors-under-100-ebay",
          "title": "Used Lenovo M14, M14d and M14t monitors"
        }
      ]
    },
    {
      "id": "seating",
      "title": "Chairs and seating",
      "note": "Compare adjustment ranges, seat dimensions, condition, and return terms; a product label cannot establish personal fit.",
      "items": [
        {
          "href": "/wfh/best-ergonomic-chairs-for-sciatica-and-lower-back-pain",
          "title": "Office chair seat depth chart"
        },
        {
          "href": "/wfh/herman-miller-aeron-vs-steelcase-gesture",
          "title": "Herman Miller Aeron vs Steelcase Gesture"
        },
        {
          "href": "/wfh/best-used-herman-miller-aeron-chairs-ebay",
          "title": "Best Used Herman Miller Aeron Chairs on eBay"
        },
        {
          "href": "/wfh/secretlab-titan-evo-vs-ergotune-supreme",
          "title": "Secretlab Titan Evo vs Ergotune Supreme"
        },
        {
          "href": "/wfh/autonomous-ergochair-pro-vs-hinomi-h1-pro",
          "title": "Autonomous ErgoChair Pro vs Hinomi H1 Pro"
        },
        {
          "href": "/wfh/purple-royal-seat-cushion-vs-cushion-lab",
          "title": "Purple Royal Seat Cushion vs Cushion Lab"
        }
      ]
    },
    {
      "id": "desk",
      "title": "Desks and daily controls",
      "note": "Choose around the space you have and the tasks you repeat: typing, pointing, switching devices, or adjusting desk height.",
      "items": [
        {
          "href": "/wfh/best-products-for-your-home-office",
          "title": "The Best Products for Your Home Office"
        },
        {
          "href": "/wfh/fully-jarvis-vs-uplift-v2-standing-desk",
          "title": "Fully Jarvis vs Uplift V2 Standing Desk"
        },
        {
          "href": "/wfh/logitech-mx-master-3s-vs-apple-magic-mouse",
          "title": "Logitech MX Master 3S vs Apple Magic Mouse"
        },
        {
          "href": "/wfh/logitech-mx-keys-s-vs-apple-magic-keyboard",
          "title": "Logitech MX Keys S vs Apple Magic Keyboard"
        },
        {
          "href": "/wfh/vari-desk-converter-vs-vivo-desk-riser",
          "title": "VariDesk Converter vs Vivo Desk Riser"
        },
        {
          "href": "/wfh/elgato-stream-deck-mk2-vs-logitech-mx-creative-console",
          "title": "Elgato Stream Deck MK.2 vs Logitech MX Creative Console"
        }
      ]
    }
  ],
  "home-kitchen": [
    {
      "id": "appliances",
      "title": "Kitchen appliances",
      "note": "Compare cooking method, usable capacity, operating space, and the cleaning routine before adding another appliance.",
      "items": [
        {
          "href": "/home-kitchen/is-ge-opal-2-0-nugget-ice-maker-worth-it",
          "title": "Is the GE Opal worth it?"
        },
        {
          "href": "/home-kitchen/best-air-fryers",
          "title": "Best Air Fryers in 2026"
        },
        {
          "href": "/home-kitchen/best-vintage-countertop-milkshake-machines-ebay",
          "title": "Best Vintage Countertop Milkshake Machines on eBay"
        },
        {
          "href": "/home-kitchen/best-coffee-makers-under-100",
          "title": "Best Coffee Makers Under $100 in 2026"
        },
        {
          "href": "/home-kitchen/instant-pot-vs-ninja-foodi",
          "title": "Instant Pot vs Ninja Foodi: Which Is Better?"
        }
      ]
    },
    {
      "id": "accessories",
      "title": "Attachments and kitchen tools",
      "note": "Check the model number and storage space first. Choose an accessory for a task you already do.",
      "items": [
        {
          "href": "/home-kitchen/kitchenaid-pasta-roller-vs-pasta-press",
          "title": "KitchenAid pasta roller vs. press"
        },
        {
          "href": "/home-kitchen/best-pizza-peels-ooni-koda-12",
          "title": "Pizza peels for the Ooni Koda 12"
        },
        {
          "href": "/home-kitchen/ninja-creami-containers-compatibility",
          "title": "Which Ninja CREAMi Containers Fit Your Machine? Original, Deluxe, and Swirl Compared"
        },
        {
          "href": "/home-kitchen/best-kitchenaid-attachments-worth-buying",
          "title": "KitchenAid attachment fit chart"
        },
        {
          "href": "/home-kitchen/best-air-fryer-accessories",
          "title": "Air fryer pan size chart"
        },
        {
          "href": "/home-kitchen/oxo-vs-chefn-corn-stripper",
          "title": "OXO vs Chef'n Corn Stripper"
        },
        {
          "href": "/home-kitchen/oxo-vs-fullstar-avocado-slicer",
          "title": "OXO vs Fullstar Avocado Slicer"
        }
      ]
    },
    {
      "id": "dorm",
      "title": "Dorm rooms and study spaces",
      "note": "Check room rules, supplied furniture, bedding dimensions, and shared items before building your shopping list.",
      "items": [
        {
          "href": "/home-kitchen/best-products-for-your-dorm-room",
          "title": "Dorm room size chart"
        },
        {
          "href": "/home-kitchen/best-dorm-room-essentials",
          "title": "Best Dorm Room Essentials for College (2026)"
        },
        {
          "href": "/home-kitchen/best-tech-for-college-students",
          "title": "Dorm chargers, surge protectors and printers"
        },
        {
          "href": "/home-kitchen/best-back-to-school-gadgets",
          "title": "Best Back-to-School Gadgets (2026)"
        },
        {
          "href": "/home-kitchen/best-dorm-organization-products",
          "title": "Best Dorm Organization Products (2026)"
        }
      ]
    },
    {
      "id": "outdoors",
      "title": "Outdoor cooking and gatherings",
      "note": "Plan where equipment will be used, how it will be carried, and where it will be stored after the season.",
      "items": [
        {
          "href": "/home-kitchen/ooni-vs-gozney-best-outdoor-pizza-oven",
          "title": "Ooni Koda 2 vs. Gozney Arc"
        },
        {
          "href": "/home-kitchen/best-picnic-essentials",
          "title": "Picnic cooler size and ice chart"
        },
        {
          "href": "/home-kitchen/best-products-for-your-backyard",
          "title": "Deck box and cushion size chart"
        }
      ]
    },
    {
      "id": "seasonal",
      "title": "Holiday and seasonal",
      "note": "Answers for this time of year: what the lights cost, gifts that still arrive, and next year's calendar.",
      "items": [
        {
          "href": "/home-kitchen/how-much-does-it-cost-to-run-christmas-lights",
          "title": "How Much Does It Cost to Run Christmas Lights?"
        },
        {
          "href": "/home-kitchen/last-minute-christmas-gifts-that-arrive-in-time",
          "title": "Last-Minute Christmas Gifts That Still Arrive in Time"
        },
        {
          "href": "/home-kitchen/digital-gifts-that-arrive-instantly",
          "title": "Digital Gifts That Arrive Instantly: Audible, Kindle and eGift Cards"
        },
        {
          "href": "/home-kitchen/free-printable-2027-calendars",
          "title": "Free Printable 2027 Calendars: Yearly, Monthly, Weekly"
        },
        {
          "href": "/home-kitchen/stocking-stuffers-under-10",
          "title": "Stocking Stuffers Under $10 That Get Used"
        },
        {
          "href": "/home-kitchen/secret-santa-gifts",
          "title": "Secret Santa Gifts for Coworkers, Friends and Family"
        },
        {
          "href": "/home-kitchen/white-elephant-gift-ideas",
          "title": "White Elephant Gift Ideas People Actually Steal"
        }
      ]
    },
    {
      "id": "printables",
      "title": "Printable planners and logs",
      "note": "Each page says exactly what the PDF holds, page by page, before you buy.",
      "items": [
        {
          "href": "/home-kitchen/printable-monthly-budget-planner",
          "title": "Printable Monthly Budget Planner"
        },
        {
          "href": "/home-kitchen/printable-password-log-book",
          "title": "Printable Password Log Book"
        },
        {
          "href": "/home-kitchen/printable-family-emergency-binder",
          "title": "Printable Family Emergency Binder"
        },
        {
          "href": "/home-kitchen/printable-home-inventory-for-insurance",
          "title": "Home Inventory for Insurance: Printable Room Checklist"
        },
        {
          "href": "/home-kitchen/printable-wedding-planning-binder",
          "title": "Printable Wedding Planning Binder"
        },
        {
          "href": "/home-kitchen/printable-baby-milestone-cards",
          "title": "Printable Baby Milestone Cards for the First Year"
        },
        {
          "href": "/home-kitchen/printable-homeschool-planner",
          "title": "Printable Homeschool Planner With 180-Day Tracker"
        },
        {
          "href": "/home-kitchen/printable-teacher-forms",
          "title": "Printable Teacher Forms: Roster, Sub Plans and More"
        }
      ]
    },
    {
      "id": "home",
      "title": "Home, family, and travel",
      "note": "Match the purchase to the room, surface, passenger, or season it needs to serve.",
      "items": [
        {
          "href": "/home-kitchen/best-fall-clothes-for-couples",
          "title": "Fall photo color chart for couples"
        },
        {
          "href": "/home-kitchen/best-halloween-candy-deals-on-amazon",
          "title": "Halloween candy amount chart"
        },
        {
          "href": "/home-kitchen/best-car-cleaning-products",
          "title": "Car surface cleaning chart"
        },
        {
          "href": "/home-kitchen/best-pet-travel-products",
          "title": "Soft carrier size chart by airline"
        },
        {
          "href": "/home-kitchen/best-solar-powered-attic-fans",
          "title": "Best Solar-Powered Attic Fans"
        },
        {
          "href": "/home-kitchen/best-kids-fort-for-girls-2026",
          "title": "Best Kids Fort for Girls in 2026"
        },
        {
          "href": "/home-kitchen/best-robot-vacuums",
          "title": "Is an older Roomba safe to buy?"
        }
      ]
    }
  ]
}

// Keep the existing automatic discovery of newly registered guides after the curated groups.
export function getShopperHubDirectory(key: keyof typeof shopperHubDirectory) {
  const groups = shopperHubDirectory[key]
  const linked = new Set(groups.flatMap(group => group.items.map(item => item.href)))
  const comparisons = key === 'coffee' ? coffeeComparisonArticles : key === 'wfh' ? wfhComparisonArticles : []
  const candidates = [...buyingGuides.filter(guide => guide.silo === key), ...comparisons]
  const items = candidates.flatMap(guide => {
    const href = 'path' in guide && guide.path ? guide.path : `/${key}/${guide.slug}`
    if (linked.has(href)) return []
    linked.add(href)
    return [{ href, title: guide.title }]
  })
  return items.length ? [...groups, { id: 'more-guides', title: 'More buying guides', note: 'Explore another equipment or setup choice.', items }] : groups
}
