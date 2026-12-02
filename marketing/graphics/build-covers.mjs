// Builds branded fallback article covers (no baked-in title, centred composition that survives any crop).
// Usage: node marketing/graphics/build-covers.mjs slug1 slug2 ...
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..', '..')
const CHROME = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const LABELS = {
  'health-tips': 'Health Tips',
  'professional-growth': 'Professional Growth',
  'digital-skills': 'Digital Skills',
  research: 'Research',
  'community-health': 'Community Health',
}
const THEMES = {
  'health-tips': ['#085555', '#0B6E6E', '#2EAE7D'],
  'professional-growth': ['#1A1A2E', '#14414F', '#0B6E6E'],
  'digital-skills': ['#3A2A05', '#8A5F10', '#E8A020'],
  research: ['#1A1A2E', '#2A2A45', '#0B6E6E'],
  'community-health': ['#064E3B', '#0B6B52', '#0F9D74'],
}
const ICONS = {
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  monitor: '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M8 20.5h8M12 16.5v4"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5a7 7 0 10-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  chat: '<path d="M4 5h16v11H10l-5 4v-4H4V5z"/>',
  shield: '<path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6l8-3z"/>',
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
  users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M2.8 20c0-3.4 2.8-6 6.2-6s6.2 2.6 6.2 6"/><circle cx="17.5" cy="9.5" r="2.6"/><path d="M16.6 14.2c3 .1 4.9 2.2 4.9 5.2"/>',
  ripples: '<circle cx="12" cy="12" r="2.2"/><circle cx="12" cy="12" r="5.8"/><circle cx="12" cy="12" r="9.4"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 018 0v3"/>',
  heart: '<path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.8 6.6 4.8c2 0 3.4 1.1 5.4 3.2 2-2.1 3.4-3.2 5.4-3.2 3.2 0 5.2 3.2 3.9 6.5-1.8 4.6-9.3 9.2-9.3 9.2z"/>',
  thermometer: '<path d="M10 14.5V5a2 2 0 014 0v9.5a4 4 0 11-4 0z"/><path d="M12 8v8"/>',
  star: '<path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2 6.4 20.3l1.2-6.3L3 9.6l6.3-.8L12 3z"/>',
  book: '<path d="M3.5 5.5c3-1 6-.8 8.5 1 2.5-1.8 5.5-2 8.5-1v13c-3-1-6-.8-8.5 1-2.5-1.8-5.5-2-8.5-1v-13z"/><path d="M12 6.5v13"/>',
  sprout: '<path d="M12 21v-9"/><path d="M12 12c0-4 3-6.5 7-6.5 0 4-3 6.5-7 6.5z"/><path d="M12 15c0-3.3-2.4-5.5-6-5.5 0 3.3 2.4 5.5 6 5.5z"/>',
}
const logoPath = resolve(here, 'assets', 'logo-icon.png').replace(/\\/g, '/')

mkdirSync(resolve(here, 'src'), { recursive: true })
for (const arg of process.argv.slice(2)) {
  const [slug, motif = "heart"] = arg.split(":")
  const file = resolve(root, 'content', 'articles', slug, 'index.mdx')
  let mdx = readFileSync(file, 'utf8')
  const cat = (mdx.match(/^category: (.+)$/m) || [])[1]?.trim() || 'health-tips'
  const [a, b, c] = THEMES[cat] || THEMES['health-tips']
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1600px;height:900px}
body{font-family:'Segoe UI','Helvetica Neue',Arial,sans-serif;background:linear-gradient(135deg,${a} 0%,${b} 55%,${c} 130%);position:relative;overflow:hidden}
.o1{position:absolute;right:-220px;top:-260px;width:820px;height:820px;border-radius:50%;background:rgba(255,255,255,.07)}
.o2{position:absolute;left:-240px;bottom:-320px;width:700px;height:700px;border-radius:50%;background:rgba(245,192,74,.10)}
.o3{position:absolute;left:46%;top:-120px;width:320px;height:320px;border-radius:50%;background:rgba(255,255,255,.05)}
.c{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:34px}
.card{width:230px;height:230px;border-radius:56px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 24px 70px rgba(0,0,0,.28)}
.card img{width:150px;height:150px;object-fit:contain}
.tag{color:#fff;font-size:42px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;opacity:.92}
.sub{color:rgba(255,255,255,.7);font-size:30px;font-weight:600;letter-spacing:.08em}
</style></head><body><div class="o1"></div><div class="o2"></div><div class="o3"></div>
<div class="c"><div class="card"><svg viewBox="0 0 24 24" width="130" height="130" fill="none" stroke="#0F9D74" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ICONS[motif] || ICONS.heart}</svg></div><div class="tag">${LABELS[cat] || 'Healths.ng'}</div><div class="sub">healths.ng</div></div>
</body></html>`
  const htmlPath = resolve(here, 'src', `cover-${slug.slice(0, 50)}.html`)
  const pngPath = resolve(here, 'png', `cover-${slug.slice(0, 50)}.png`)
  mkdirSync(dirname(pngPath), { recursive: true })
  writeFileSync(htmlPath, html, 'utf8')
  execFileSync(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    '--force-device-scale-factor=1', '--window-size=1600,900', '--virtual-time-budget=4000',
    `--screenshot=${pngPath}`, `file:///${htmlPath.replace(/\\/g, '/')}`,
  ], { stdio: 'ignore' })
  const destRel = `/images/articles/branded-${slug.slice(0, 55)}.webp`
  await sharp(pngPath).resize({ width: 1200 }).webp({ quality: 82 }).toFile(resolve(root, 'public', destRel.replace(/^\//, '')))
  mdx = mdx.replace(/^coverImage: .*$/m, `coverImage: ${destRel}`)
  writeFileSync(file, mdx, 'utf8')
  console.log('cover', slug, cat)
}
