/**
 * Builds web-ready derivatives of the studio portraits in /public/images.
 *
 * The originals are 2736×4104 camera files of 3–5 MB each; shipping them (even
 * through the Next.js image optimizer) is slow and expensive. This script
 * writes cropped WebP versions into /public/images/optimized, plus the social
 * share card and the full icon set.
 *
 * Run with: npm run optimize:images
 */
import { mkdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pub = path.join(root, 'public')
const outDir = path.join(pub, 'images', 'optimized')

const HARBOR = '#0B1D2E'
const COPPER = '#C2703D'
const PAPER = '#F7F5F0'

/** Every source portrait is this size, so crops can be expressed in pixels. */
const SRC_W = 2736
const SRC_H = 4104

/**
 * `top` is the vertical crop offset into the source, chosen per photo so the
 * subject's head sits with a little headroom rather than being centred by
 * default (which would cut the chin on a 4:5 and the forehead on a 16:9).
 */
const derivatives = [
  {
    src: 'images/jhanselProfile1/one.jpg',
    out: 'portrait-hero.webp',
    aspect: 4 / 5,
    top: 150,
    width: 1000,
  },
  {
    src: 'images/jhanselProfile1/four.jpg',
    out: 'portrait-attorney.webp',
    aspect: 4 / 5,
    top: 180,
    width: 900,
  },
]

/**
 * Fades a buffer out towards its left edge, so a portrait can be laid over the
 * harbour background without leaving a hard vertical seam where it starts.
 */
async function fadeLeft(input, width, height, solidFrom = 0.5) {
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <defs>
        <linearGradient id="m" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fff" stop-opacity="0"/>
          <stop offset="${solidFrom * 100}%" stop-color="#fff" stop-opacity="1"/>
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#m)"/>
    </svg>`,
  )

  return sharp(input)
    .ensureAlpha()
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer()
}

/** Crops a source portrait to an aspect ratio and scales it to a given height. */
function cropPortrait(src, { aspect, top, height }) {
  const cropHeight = Math.round(SRC_W / aspect)
  const offset = Math.min(top, Math.max(0, SRC_H - cropHeight))

  return sharp(path.join(pub, src))
    .rotate()
    .extract({ left: 0, top: offset, width: SRC_W, height: cropHeight })
    .resize({ height })
    .toBuffer()
}

async function buildDerivatives() {
  for (const { src, out, aspect, top, width } of derivatives) {
    const cropHeight = Math.round(SRC_W / aspect)
    const offset = Math.min(top, Math.max(0, SRC_H - cropHeight))

    await sharp(path.join(pub, src))
      .rotate()
      .extract({ left: 0, top: offset, width: SRC_W, height: cropHeight })
      .resize({ width })
      .webp({ quality: 82, effort: 5 })
      .toFile(path.join(outDir, out))

    const { size } = await stat(path.join(outDir, out))
    console.log(`  ${out.padEnd(24)} ${width}×${Math.round(width / aspect)}  ${Math.round(size / 1024)} kB`)
  }
}

/**
 * 1280×720 poster for the video facade: the portrait sits at natural scale on
 * the right of a harbour field, leaving the centre clear for the play button.
 */
async function buildVideoPoster() {
  const width = 1280
  const height = 720
  const portraitWidth = 700

  const portrait = await cropPortrait('images/jhanselProfile1/six.jpg', {
    aspect: portraitWidth / height,
    top: 150,
    height,
  })
  const faded = await fadeLeft(portrait, portraitWidth, height, 0.42)

  const base = await sharp({
    create: { width, height, channels: 3, background: HARBOR },
  })
    .png()
    .toBuffer()

  await sharp(base)
    .composite([{ input: faded, top: 0, left: width - portraitWidth }])
    .webp({ quality: 82, effort: 5 })
    .toFile(path.join(outDir, 'video-poster.webp'))

  console.log(`  video-poster.webp        ${width}×${height}`)
}

/** 1200×630 Open Graph card: copy on the left, portrait bleeding in at right. */
async function buildOgImage() {
  const portraitWidth = 560
  const portrait = await cropPortrait('images/jhanselProfile1/two.jpg', {
    aspect: portraitWidth / 630,
    top: 120,
    height: 630,
  })
  const faded = await fadeLeft(portrait, portraitWidth, 630, 0.5)

  const base = await sharp({
    create: { width: 1200, height: 630, channels: 3, background: HARBOR },
  })
    .png()
    .toBuffer()

  const text = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <rect x="80" y="104" width="56" height="3" fill="${COPPER}"/>
      <text x="80" y="182" font-family="Georgia, 'Times New Roman', serif" font-size="68" fill="${PAPER}">The Closing Company</text>
      <text x="80" y="246" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="${COPPER}" letter-spacing="1.5">REAL ESTATE CLOSINGS · SAN JUAN, PR</text>
      <text x="80" y="340" font-family="Arial, Helvetica, sans-serif" font-size="29" fill="#C3CBD4">Title searches, escrow coordination, transactional</text>
      <text x="80" y="382" font-family="Arial, Helvetica, sans-serif" font-size="29" fill="#C3CBD4">structuring and closing notary services.</text>
      <text x="80" y="534" font-family="Arial, Helvetica, sans-serif" font-size="23" fill="#8A96A3">1064 Ave. Ponce de Leon · San Juan, PR 00907</text>
    </svg>`,
  )

  await sharp(base)
    .composite([
      { input: faded, top: 0, left: 1200 - portraitWidth },
      { input: text, top: 0, left: 0 },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(pub, 'og.jpg'))

  console.log('  og.jpg                   1200×630')
}

/** The keyhole mark, used for the favicon and the home-screen icons. */
const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="12" fill="${HARBOR}"/>
  <rect x="4.5" y="4.5" width="55" height="55" rx="9" fill="none" stroke="${COPPER}" stroke-opacity="0.55"/>
  <circle cx="32" cy="26" r="9" fill="${COPPER}"/>
  <path d="M26 32 L38 32 L41.5 47 L22.5 47 Z" fill="${COPPER}"/>
</svg>
`

/** Packs PNG buffers into a multi-size .ico container. */
function packIco(images) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0) // reserved
  header.writeUInt16LE(1, 2) // type: icon
  header.writeUInt16LE(images.length, 4)

  let offset = 6 + images.length * 16
  const entries = []
  for (const { size, data } of images) {
    const entry = Buffer.alloc(16)
    entry.writeUInt8(size >= 256 ? 0 : size, 0)
    entry.writeUInt8(size >= 256 ? 0 : size, 1)
    entry.writeUInt8(0, 2) // palette
    entry.writeUInt8(0, 3) // reserved
    entry.writeUInt16LE(1, 4) // colour planes
    entry.writeUInt16LE(32, 6) // bits per pixel
    entry.writeUInt32LE(data.length, 8)
    entry.writeUInt32LE(offset, 12)
    entries.push(entry)
    offset += data.length
  }

  return Buffer.concat([header, ...entries, ...images.map((image) => image.data)])
}

async function buildIcons() {
  await writeFile(path.join(pub, 'icon.svg'), markSvg, 'utf8')
  await sharp(Buffer.from(markSvg)).resize(180, 180).png().toFile(path.join(pub, 'apple-touch-icon.png'))
  await sharp(Buffer.from(markSvg)).resize(512, 512).png().toFile(path.join(pub, 'icon-512.png'))

  const sizes = [16, 32, 48]
  const images = await Promise.all(
    sizes.map(async (size) => ({
      size,
      data: await sharp(Buffer.from(markSvg)).resize(size, size).png().toBuffer(),
    })),
  )
  await writeFile(path.join(pub, 'favicon.ico'), packIco(images))

  console.log('  icon.svg, favicon.ico, apple-touch-icon.png, icon-512.png')
}

await mkdir(outDir, { recursive: true })
console.log('Building image derivatives…')
await buildDerivatives()
await buildVideoPoster()
await buildOgImage()
await buildIcons()
console.log('Done.')
