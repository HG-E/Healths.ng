// Builds the default social-share image (1200x630) -> public/og/default-og.jpg
// Usage: node marketing/graphics/build-og.mjs
import { writeFileSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const here = dirname(fileURLToPath(import.meta.url))
const CHROME = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const htmlPath = resolve(here, 'src', 'og-default.html')
const pngPath = resolve(here, 'png', 'og-default.png')
const outPath = resolve(here, '..', '..', 'public', 'og', 'default-og.jpg')
mkdirSync(dirname(outPath), { recursive: true })

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px}
body{font-family:'Segoe UI','Helvetica Neue',Arial,sans-serif;color:#fff;background:linear-gradient(135deg,#064E3B 0%,#0B6B52 60%,#0F9D74 130%);position:relative;overflow:hidden}
.c1{position:absolute;right:-180px;top:-200px;width:620px;height:620px;border-radius:50%;background:rgba(255,255,255,.07)}
.c2{position:absolute;left:-200px;bottom:-260px;width:520px;height:520px;border-radius:50%;background:rgba(245,192,74,.10)}
.wrap{position:absolute;inset:0;padding:64px 80px;display:flex;flex-direction:column}
.logo{background:#fff;border-radius:22px;padding:16px 26px;align-self:flex-start;box-shadow:0 10px 36px rgba(0,0,0,.25)}
.logo img{height:74px;display:block}
h1{margin-top:auto;font-size:68px;line-height:1.06;font-weight:800;letter-spacing:-.02em;max-width:980px}
h1 em{font-style:normal;color:#F5C04A}
p{margin-top:22px;font-size:30px;font-weight:600;color:#CFF1E4}
</style></head><body><div class="c1"></div><div class="c2"></div><div class="wrap">
<div class="logo"><img src="../assets/logo-full.png" alt=""></div>
<h1>Health media, digital visibility &amp; <em>healthcare transformation.</em></h1>
<p>healths.ng &nbsp;·&nbsp; Websites · Visibility · Health media · Training</p>
</div></body></html>`

writeFileSync(htmlPath, html, 'utf8')
execFileSync(CHROME, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
  '--force-device-scale-factor=1', '--window-size=1200,630', '--virtual-time-budget=4000',
  `--screenshot=${pngPath}`, `file:///${htmlPath.replace(/\\/g, '/')}`,
], { stdio: 'ignore' })
await sharp(pngPath).jpeg({ quality: 88 }).toFile(outPath)
console.log('wrote', outPath)
