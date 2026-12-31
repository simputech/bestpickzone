'use client'
import { useState } from 'react'

const families: { digits: RegExp; name: string; pack: string; size: string }[] = [
  { digits: /^(NC|CN)(299|3\d\d)/, name: 'Original', pack: 'XSKPLID2CD (two pints) or XSKPLD4BCD (four pints)', size: '16 oz Original pint' },
  { digits: /^(NC|CN)(5|6)\d\d/, name: 'Deluxe or XL', pack: 'XSKPNTLD2 (two tubs) or XSK5PNTLD1 (one tub)', size: '24 oz Deluxe tub' },
  { digits: /^(NC|CN)7\d\d/, name: 'Scoop & Swirl', pack: 'XSK7PNTLD2 (two pints) or XSK7PNTLD4 (four pints)', size: '16 oz Swirl pint' },
  { digits: /^(NC|CN)(1\d\d|20\d)/, name: 'Breeze', pack: 'XSKNC1PNT2 (two pints)', size: '16 oz Breeze pint' },
]

export default function CreamiModelLookup() {
  const [value, setValue] = useState('')
  const model = value.toUpperCase().replace(/[^A-Z0-9]/g, '')
  const full = /^(NC|CN)?\d{3}/.test(model)
  const code = /^\d/.test(model) ? `NC${model}` : model
  const match = full ? families.find(f => f.digits.test(code)) : undefined
  return <section aria-label="CREAMi model lookup" className="my-7 rounded-2xl border-2 border-teal-700 bg-white p-5 md:p-6">
    <label htmlFor="creami-model" className="block text-xl font-extrabold text-slate-900">Type your CREAMi model number</label>
    <p className="mt-1 text-sm text-gray-700">It is on the label on the machine and starts with NC or CN.</p>
    <input id="creami-model" value={value} onChange={e => setValue(e.target.value)} placeholder="NC301" autoComplete="off" autoCapitalize="characters" className="mt-3 w-full max-w-xs rounded-lg border border-gray-400 px-4 py-3 text-lg font-semibold uppercase text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700" />
    <p aria-live="polite" className="mt-3 min-h-[3rem] text-base text-slate-900">
      {match ? <><strong>{match.name}:</strong> you need the {match.size}. Look for pack {match.pack}.</> : full ? 'We don’t have that number. Check the label again, or ask Ninja before you order.' : ''}
    </p>
  </section>
}
