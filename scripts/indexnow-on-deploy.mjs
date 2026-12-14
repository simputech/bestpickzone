// Tell IndexNow (Bing, Yandex and others) about pages changed in this production deploy.
// Runs at the end of `npm run build`. It never fails the build: any problem is logged and skipped.
import { execSync } from 'node:child_process'
import fs from 'node:fs'

const key = '6b0e1c6c7a8248d5b5c9ab2f718f3d41'
const host = 'bestpickzone.com'

async function main() {
  if (process.env.VERCEL_ENV !== 'production') return console.log('IndexNow: not a production build, skipped.')
  const prev = process.env.VERCEL_GIT_PREVIOUS_SHA
  let files = []
  for (const range of [prev ? `${prev} HEAD` : null, 'HEAD~1 HEAD']) {
    if (!range) continue
    try { files = execSync(`git diff --name-only ${range}`, { encoding: 'utf8' }).split('\n').filter(Boolean); break } catch { /* shallow clone: try the next range */ }
  }
  if (!files.length) return console.log('IndexNow: no changed files found, skipped.')
  const guideData = fs.readFileSync('lib/buying-guide-data.ts', 'utf8')
  const guidePath = (slug) => {
    const m = new RegExp(`\\{"slug": "${slug}", "silo": "([^"]+)"[^\\n]*?(?:"path": "([^"]+)")?[^\\n]*\\}`).exec(guideData)
    return m ? (m[2] || `/${m[1]}/${slug}`) : null
  }
  const paths = new Set()
  for (const f of files) {
    let m
    if ((m = /^app\/(.*)page\.tsx$/.exec(f)) && !m[1].includes('[')) paths.add('/' + m[1].replace(/\/$/, ''))
    else if ((m = /^content\/buying-guides\/(.+)\.html$/.exec(f))) { const p = guidePath(m[1]); if (p) paths.add(p) }
  }
  // A change to scripts/indexnow-full-submit.txt submits every sitemap URL once
  // (the list is written by validate-indexability earlier in the build).
  if (files.includes('scripts/indexnow-full-submit.txt')) {
    try { for (const p of JSON.parse(fs.readFileSync('.next/indexnow-urls.json', 'utf8'))) paths.add(p) } catch { console.log('IndexNow: sitemap URL list not found.') }
  }
  const urls = [...paths].map(p => `https://${host}${p === '/' ? '/' : p}`).filter(u => !u.includes('/api/')).slice(0, 10000)
  if (!urls.length) return console.log('IndexNow: no page changes in this deploy.')
  const res = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: urls }) })
  console.log(`IndexNow: submitted ${urls.length} URL(s), status ${res.status}.`)
}

main().catch(err => console.log(`IndexNow: skipped (${err.message})`))
