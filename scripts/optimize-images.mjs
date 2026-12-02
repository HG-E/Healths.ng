// Converts source images to web-ready WebP (max 1200px wide).
// Usage: node scripts/optimize-images.mjs <jobs.json>
// jobs.json maps  "/images/articles/name.webp" -> "absolute/source/path"
import { readFileSync, mkdirSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import sharp from 'sharp'

const jobs = JSON.parse(readFileSync(process.argv[2], 'utf8'))
let ok = 0
let bytes = 0
for (const [dest, src] of Object.entries(jobs)) {
  const out = resolve('public', dest.replace(/^\//, ''))
  mkdirSync(dirname(out), { recursive: true })
  try {
    await sharp(src, { limitInputPixels: false })
      .rotate()
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(out)
    ok++
    bytes += statSync(out).size
  } catch (e) {
    console.error('FAILED', src, e.message)
  }
}
console.log(`${ok}/${Object.keys(jobs).length} images, ${(bytes / 1048576).toFixed(1)} MB`)
