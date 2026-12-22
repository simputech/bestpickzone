'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

// Shown until Christmas Day; hidden automatically after Dec 24, 2026 (Eastern).
const END = Date.parse('2026-12-25T05:00:00Z')
const SWITCH = Date.parse('2026-12-21T05:00:00Z')
const instant = [
  { href: '/home-kitchen/digital-gifts-that-arrive-instantly', label: 'Gifts that arrive instantly' },
  { href: '/amazon-offers/audible-12-month-gift-membership', label: 'Audible gifts' },
  { href: '/amazon-offers/kindle-unlimited-24-month-gift', label: 'Kindle Unlimited gifts' },
  { href: '/home-kitchen/last-minute-christmas-gifts-that-arrive-in-time', label: 'Last-minute gifts' },
  { href: '/books/gifts-for-readers-by-budget', label: 'Gifts for readers' },
]
const links = [
  { href: '/home-kitchen/last-minute-christmas-gifts-that-arrive-in-time', label: 'Last-minute gifts' },
  { href: '/home-kitchen/stocking-stuffers-under-10', label: 'Stocking stuffers' },
  { href: '/home-kitchen/secret-santa-gifts', label: 'Secret Santa' },
  { href: '/home-kitchen/white-elephant-gift-ideas', label: 'White elephant' },
  { href: '/books/gifts-for-readers-by-budget', label: 'Gifts for readers' },
  { href: '/coffee/coffee-gifts-under-25-and-50', label: 'Coffee gifts under $50' },
  { href: '/wfh/desk-gifts-under-25-and-50', label: 'Desk gifts under $50' },
]

export default function ChristmasStrip() {
  const [show, setShow] = useState(false)
  const [late, setLate] = useState(false)
  useEffect(() => { setShow(Date.now() < END); setLate(Date.now() >= SWITCH) }, [])
  if (!show) return null
  const items = late ? instant : links
  return (
    <nav aria-label="Christmas gift guides" className="mx-auto my-6 max-w-5xl rounded-2xl border border-red-200 bg-red-50 px-4 py-3">
      <p className="text-sm font-bold text-red-800">{late ? 'Too late to ship? These arrive by email.' : 'Still shopping for Christmas?'}</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {items.map((l) => <li key={l.href}><Link href={l.href} className="inline-block rounded-full border border-red-200 bg-white px-3 py-1 text-sm font-semibold text-red-900 hover:bg-red-100">{l.label}</Link></li>)}
      </ul>
    </nav>
  )
}
