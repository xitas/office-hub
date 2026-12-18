/**
 * Builds every icon size from the two hand-made sources in src/assets/brand/:
 *   hub.svg        master (512 viewBox): rounded square + the "Hub" symbol
 *   hub-small.svg  16 px variant (no links, larger dots)
 *
 *   npm run icons        (needs Google Chrome, like `npm run review`)
 *
 * Writes:
 *   public/favicon.svg             small variant (tabs draw it at 16 CSS px, also at 200% zoom)
 *   public/favicon.ico             16 (small variant), 32 and 48 (master); PNG-compressed entries
 *   public/apple-touch-icon.png    180, opaque: full-bleed colour, iOS rounds the corners itself
 *   public/icon-192.png, icon-512.png            master, transparent corners
 *   public/icon-maskable-512.png   full-bleed colour, symbol inside the 80% safe zone
 *   ../docs/logo.svg               the master, for the README
 * PNGs are rendered by Chrome through Playwright (already a pinned dev dependency); no other image tool.
 */
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const brand = path.join(root, 'src/assets/brand')
const pub = path.join(root, 'public')
const docs = path.resolve(root, '../docs')

const master = readFileSync(path.join(brand, 'hub.svg'), 'utf8')
const small = readFileSync(path.join(brand, 'hub-small.svg'), 'utf8')
const colour = master.match(/<rect id="bg"[^>]*fill="(#[0-9a-fA-F]{6})"/)?.[1]
const symbol = master.match(/<g id="symbol">[\s\S]*<\/g>(?=\s*<\/svg>)/)?.[0]
if (!colour || !symbol) throw new Error('hub.svg: expected <rect id="bg" fill="#rrggbb"> and <g id="symbol">')

/** Square, full-bleed background with the symbol scaled around the centre (maskable / Apple icons). */
const fullBleed = (scale) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="${colour}"/>` +
  `<g transform="translate(256 256) scale(${scale}) translate(-256 -256)">${symbol}</g></svg>`

const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ deviceScaleFactor: 1 })
/** Rendered as an <img>, i.e. with the strict XML parser browsers use for icon files: a broken SVG fails here. */
async function png(svg, size, { opaque = false } = {}) {
  const src = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
  await page.setViewportSize({ width: size, height: size })
  await page.setContent(`<!doctype html><style>html,body{margin:0;background:transparent}img{display:block}</style><img width="${size}" height="${size}">`)
  const ok = await page.evaluate(
    (s) => new Promise((done) => { const img = document.querySelector('img'); img.onload = () => done(true); img.onerror = () => done(false); img.src = s }),
    src,
  )
  if (!ok) throw new Error(`SVG failed to load as an image (${size}px): check it is valid XML`)
  return page.screenshot({ clip: { x: 0, y: 0, width: size, height: size }, omitBackground: !opaque })
}

/** .ico with PNG entries (supported by every current browser and Windows since Vista). */
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  let offset = header.length
  images.forEach(({ size, data }, i) => {
    const e = 6 + 16 * i
    header.writeUInt8(size >= 256 ? 0 : size, e)
    header.writeUInt8(size >= 256 ? 0 : size, e + 1)
    header.writeUInt16LE(1, e + 4) // colour planes
    header.writeUInt16LE(32, e + 6) // bits per pixel
    header.writeUInt32LE(data.length, e + 8)
    header.writeUInt32LE(offset, e + 12)
    offset += data.length
  })
  return Buffer.concat([header, ...images.map((i) => i.data)])
}

try {
  const out = {
    'favicon.ico': ico([
      { size: 16, data: await png(small, 16) },
      { size: 32, data: await png(master, 32) },
      { size: 48, data: await png(master, 48) },
    ]),
    'apple-touch-icon.png': await png(fullBleed(0.86), 180, { opaque: true }),
    'icon-192.png': await png(master, 192),
    'icon-512.png': await png(master, 512),
    // Safe zone: a circle of 40% radius (204.8 px). The outer dots reach 164 + 44 = 208 px from the centre at
    // scale 1, so 0.8 keeps the whole symbol inside with room to spare (166 px).
    'icon-maskable-512.png': await png(fullBleed(0.8), 512, { opaque: true }),
  }
  for (const [name, data] of Object.entries(out)) writeFileSync(path.join(pub, name), data)
  copyFileSync(path.join(brand, 'hub-small.svg'), path.join(pub, 'favicon.svg'))
  mkdirSync(docs, { recursive: true })
  copyFileSync(path.join(brand, 'hub.svg'), path.join(docs, 'logo.svg'))
  console.log(`Icons written to ${path.relative(process.cwd(), pub) || '.'} and docs/logo.svg`)
} finally {
  await browser.close()
}
