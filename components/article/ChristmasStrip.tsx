'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

// Shown until Christmas Day; hidden automatically after Dec 24, 2026 (Eastern).
const END = Date.parse('2026-12-25T05:00:00Z')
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
  useEffect(() => { setShow(Date.now() < END) }, [])
  if (!show) return null
  return (
    <nav aria-label="Christmas gift guides" className="mx-auto my-6 max-w-5xl rounded-2xl border border-red-200 bg-red-50 px-4 py-3">
      <p className="text-sm font-bold text-red-800">Still shopping for Christmas?</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {links.map((l) => <li key={l.href}><Link href={l.href} className="inline-block rounded-full border border-red-200 bg-white px-3 py-1 text-sm font-semibold text-red-900 hover:bg-red-100">{l.label}</Link></li>)}
      </ul>
    </nav>
  )
}
