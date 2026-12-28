import { printables } from '@/lib/printables'

/** What each paid printable holds, for the offer card, the home page and the Product data. Buy links are the live Stripe ones. */
export type PrintableOffer = { pages: number; headline: string; summary: string; points: string[]; fit: string[]; buyUrl: string }

export const PRINTABLE_PRICE = '2.99'

const offers: Record<string, PrintableOffer> = {
  'printable-password-log-book': {
    pages: 25,
    headline: 'Find any login in seconds, without an app',
    summary: 'An A to Z book for website logins, Wi-Fi and devices.',
    points: ['A to Z pages with room for 78 accounts', 'A page for email and banking recovery details', 'Wi-Fi, router and smart home pages', 'A change log, plus rules for hints and safe storage'],
    fit: ['You keep logins on sticky notes or loose paper.', 'Someone at home needs to find an account if you cannot.', 'You do not want a password manager.'],
    buyUrl: 'https://buy.stripe.com/eVq6oG5QMgvY02S44TenS0a',
  },
  'printable-monthly-budget-planner': {
    pages: 30,
    headline: 'Plan the month, then see where the money went',
    summary: 'A full year of budgets, spending logs and savings goals.',
    points: ['12 monthly budgets with planned and actual columns', '12 spending logs, one for each month', 'A bill tracker with a box for every month', 'Savings goals and a year-end summary'],
    fit: ['Budget apps never stick for you.', 'You want one place for bills and spending.', 'You can spare about ten minutes a week.'],
    buyUrl: 'https://buy.stripe.com/4gM14m7YUgvYeXM44TenS0b',
  },
  'printable-wedding-planning-binder': {
    pages: 17,
    headline: 'Keep the whole wedding in one binder',
    summary: 'Timeline, budget, guest list, vendors and day-of schedule.',
    points: ['32 tasks from 12 months out to the final week', 'A budget with deposits and balances due', 'Guest list pages with RSVP and meal columns', 'Vendor pages, a seating chart and a day-of schedule'],
    fit: ['You are planning without a full-time planner.', 'Your details are spread across texts and emails.', 'You want pages to hand to a helper on the day.'],
    buyUrl: 'https://buy.stripe.com/fZubJ0gvqcfIcPEfNBenS0c',
  },
  'printable-baby-milestone-cards': {
    pages: 14,
    headline: 'Mark every month of the first year',
    summary: '24 photo cards for months 1 to 12 and first moments.',
    points: ['A birth card and 12 monthly cards', '10 cards for firsts, such as first steps', 'A blank card for your own moment', 'Lines for the date, weight and a short note'],
    fit: ['You want monthly photos that match.', 'You like a plain design with no cartoon theme.', 'You need a small gift for new parents.'],
    buyUrl: 'https://buy.stripe.com/4gMdR81Aw6VoaHweJxenS0d',
  },
  'printable-home-inventory-for-insurance': {
    pages: 20,
    headline: 'Know what you own before you need to claim it',
    summary: 'Room-by-room lists, valuables, serial numbers and a claim log.',
    points: ['14 room pages, from living room to garage', 'A valuables log with appraisal dates', 'An electronics page for serial numbers', 'Policy details and a claim log'],
    fit: ['You have insurance but no list of what you own.', 'You just moved or bought new things.', 'You want a paper copy to store away from home.'],
    buyUrl: 'https://buy.stripe.com/5kQ5kCbb6cfI16W7h5enS0e',
  },
  'printable-family-emergency-binder': {
    pages: 18,
    headline: 'Put what your family needs in one place',
    summary: 'Contacts, plans, medical notes and a go-bag checklist.',
    points: ['18 labeled rows for emergency contacts', 'Meeting places, routes and shutoff locations', 'Medical notes for six people and a medications list', 'A document locator and an 18-item go-bag checklist'],
    fit: ['Only one person at home knows where things are.', 'You have children, pets or daily medications.', 'A sitter or grandparent may need the details.'],
    buyUrl: 'https://buy.stripe.com/9B69AS0ws3Jc16W7h5enS0f',
  },
  'printable-teacher-forms': {
    pages: 18,
    headline: 'The classroom forms you keep remaking, done',
    summary: 'Roster, sub plans, contact log, gradebook and more.',
    points: ['Class roster, attendance and seating chart', 'Two substitute plan pages', 'Parent contact log and conference form', 'Lesson plan, gradebook and year-end checklist'],
    fit: ['You make the same forms every August.', 'You need sub plans ready before a sick day.', 'You want plain pages that copy well in black and white.'],
    buyUrl: 'https://buy.stripe.com/00w4gy4MI6VoeXMbxlenS0g',
  },
  'printable-homeschool-planner': {
    pages: 17,
    headline: 'Plan the week and keep the records',
    summary: 'Weekly plans, 180-day attendance, grades and reading logs.',
    points: ['Two weekly plan layouts and a daily checklist', 'A 180-day attendance tracker', 'Reading, field trip and portfolio logs', 'Grades for 14 subjects across three terms'],
    fit: ['Your state asks for attendance or work samples.', 'You teach up to three children.', 'You want undated weekly pages to start any time.'],
    buyUrl: 'https://buy.stripe.com/14A3cu1AwcfI02S9pdenS0h',
  },
}

export function getPrintableOffer(slug: string): (PrintableOffer & { slug: string; title: string; path: string }) | null {
  const offer = Object.prototype.hasOwnProperty.call(offers, slug) ? offers[slug] : undefined
  return offer ? { ...offer, slug, title: printables[slug].title, path: printables[slug].guide } : null
}

export const allPrintableOffers = Object.keys(offers).map((slug) => getPrintableOffer(slug)!)
