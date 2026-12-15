'use client'

import { usePathname } from 'next/navigation'
import BookTrialLinks from './BookTrialLinks'

// Kindle and e-reader pages get the same reading-trial box as book lists.
export default function KindleTrialLinks() {
  const path = usePathname() ?? ''
  return /kindle|e-reader/.test(path) ? <BookTrialLinks /> : null
}
