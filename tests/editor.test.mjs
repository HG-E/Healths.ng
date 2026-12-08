// Checks the content editor at /keystatic, which only runs in development.
// Uses the browser already installed (Edge on Windows, Chrome elsewhere).
// Stop `npm run dev` before running this.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { chromium } from 'playwright-core'
import matter from 'gray-matter'
import { startSite } from './server.mjs'

const ARTICLES = 'content/articles'
const read = (slug) => fs.readFileSync(`${ARTICLES}/${slug}/index.mdx`, 'utf8')
const slugs = fs.readdirSync(ARTICLES)
const blocks = (text) => [...text.matchAll(/<([A-Z][A-Za-z]*)/g)].map((m) => m[1])

let site, browser, page
before(async () => {
  site = await startSite('dev', 3919)
  browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL ?? (process.platform === 'win32' ? 'msedge' : 'chrome') })
  page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
})
after(async () => {
  await browser?.close()
  site?.stop()
})

const open = async (slug) => {
  await page.goto(`${site.url}/keystatic/collection/articles/item/${slug}`, { timeout: 120_000 })
  await page.locator('[contenteditable="true"]').first().waitFor({ timeout: 60_000 })
}

test('every block used in an article is known to the editor', () => {
  const config = fs.readFileSync('keystatic.config.ts', 'utf8')
  const used = new Set(slugs.flatMap((s) => blocks(read(s))))
  for (const name of used) assert.match(config, new RegExp(`\\b${name}: (block|wrapper|inline)\\(`), `<${name}> is not set up in keystatic.config.ts`)
})

test('the editor loads and opens an article with each kind of block', async () => {
  await page.goto(`${site.url}/keystatic`, { timeout: 120_000 })
  await page.getByText('Dashboard').first().waitFor({ timeout: 60_000 })
  const sample = new Map()
  for (const slug of slugs) for (const name of blocks(read(slug))) sample.set(name, slug)
  for (const slug of new Set(sample.values())) await open(slug)
})

test('saving an article keeps its details', async () => {
  const slug = slugs.find((s) => matter(read(s)).data.coverImage)
  const file = `${ARTICLES}/${slug}/index.mdx`
  const original = fs.readFileSync(file)
  try {
    await open(slug)
    const excerpt = page.getByLabel('Excerpt', { exact: true }).first()
    await excerpt.fill(`${await excerpt.inputValue()} checked`)
    const saved = page.waitForResponse((r) => r.url().includes('/api/keystatic/update'), { timeout: 60_000 })
    await page.getByRole('button', { name: 'Save', exact: true }).first().click()
    assert.ok((await saved).ok(), 'the editor refused to save')

    const was = matter(original.toString('utf8')).data
    const now = matter(fs.readFileSync(file, 'utf8')).data
    for (const key of Object.keys(was)) {
      if (key === 'excerpt') continue
      // The editor writes dates without quotes, which read back as Date values.
      const plain = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v)
      assert.deepEqual(plain(now[key]), plain(was[key]), `saving changed or removed "${key}"`)
    }
  } finally {
    fs.writeFileSync(file, original)
  }
})
