import { createDecipheriv } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import path from 'node:path'

// Paid printables sold through Stripe payment links. Each PDF is stored encrypted
// (AES-256-GCM: iv[12] | tag[16] | ciphertext). The key exists only in that
// product's Stripe success URL, so only buyers reach a working download link.
export const printables: Record<string, { title: string; guide: string }> = {
  'printable-password-log-book': { title: 'Password Log Book', guide: '/home-kitchen/printable-password-log-book' },
  'printable-monthly-budget-planner': { title: 'Monthly Budget Planner', guide: '/home-kitchen/printable-monthly-budget-planner' },
  'printable-wedding-planning-binder': { title: 'Wedding Planning Binder', guide: '/home-kitchen/printable-wedding-planning-binder' },
  'printable-baby-milestone-cards': { title: 'Baby Milestone Cards', guide: '/home-kitchen/printable-baby-milestone-cards' },
  'printable-home-inventory-for-insurance': { title: 'Home Inventory for Insurance', guide: '/home-kitchen/printable-home-inventory-for-insurance' },
  'printable-family-emergency-binder': { title: 'Family Emergency Binder', guide: '/home-kitchen/printable-family-emergency-binder' },
  'printable-teacher-forms': { title: 'Teacher Forms Pack', guide: '/home-kitchen/printable-teacher-forms' },
  'printable-homeschool-planner': { title: 'Homeschool Planner', guide: '/home-kitchen/printable-homeschool-planner' },
}

export function isPrintable(slug: string | undefined | null): slug is string {
  return !!slug && Object.prototype.hasOwnProperty.call(printables, slug)
}

export function looksLikeKey(k: string | undefined | null): k is string {
  return !!k && /^[A-Za-z0-9_-]{43}$/.test(k)
}

export async function decryptPrintable(slug: string, k: string): Promise<Buffer | null> {
  if (!isPrintable(slug) || !looksLikeKey(k)) return null
  const key = Buffer.from(k, 'base64url')
  if (key.length !== 32) return null
  const blob = await readFile(path.join(process.cwd(), 'private-assets', 'printables', `${slug}.pdf.enc`))
  try {
    const d = createDecipheriv('aes-256-gcm', key, blob.subarray(0, 12))
    d.setAuthTag(blob.subarray(12, 28))
    return Buffer.concat([d.update(blob.subarray(28)), d.final()])
  } catch {
    return null
  }
}
