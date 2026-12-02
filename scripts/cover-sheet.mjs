// Builds contact sheets of article covers for review: node scripts/cover-sheet.mjs <outDir>
import { readdirSync, readFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import sharp from 'sharp'

const out = resolve(process.argv[2] || 'tmp-sheets')
mkdirSync(out, { recursive: true })
const dir = resolve('content/articles')
const items = []
for (const slug of readdirSync(dir).sort()) {
  let txt
  try { txt = readFileSync(resolve(dir, slug, 'index.mdx'), 'utf8') } catch { continue }
  const m = txt.match(/^coverImage: (.+)$/m)
  if (m) items.push({ slug, cover: m[1].trim() })
}
const W = 360, H = 240, COLS = 4, ROWS = 4, PER = COLS * ROWS
for (let s = 0; s * PER < items.length; s++) {
  const chunk = items.slice(s * PER, (s + 1) * PER)
  const comps = []
  for (let i = 0; i < chunk.length; i++) {
    const { slug, cover } = chunk[i]
    const buf = await sharp(resolve('public', cover.replace(/^\//, '')))
      .resize(W, H, { fit: 'cover' }).toBuffer()
    const x = (i % COLS) * (W + 8), y = Math.floor(i / COLS) * (H + 8)
    comps.push({ input: buf, left: x, top: y })
    const label = `${s * PER + i + 1}`
    const svg = `<svg width="46" height="30" xmlns="http://www.w3.org/2000/svg"><rect width="46" height="30" fill="#000" opacity=".75"/><text x="23" y="21" font-size="18" fill="#fff" text-anchor="middle" font-family="Arial">${label}</text></svg>`
    comps.push({ input: Buffer.from(svg), left: x, top: y })
  }
  await sharp({ create: { width: COLS * (W + 8), height: ROWS * (H + 8), channels: 3, background: '#ffffff' } })
    .composite(comps).jpeg({ quality: 80 }).toFile(resolve(out, `sheet-${s + 1}.jpg`))
}
console.log(items.map((it, i) => `${i + 1} ${it.slug}`).join('\n'))
