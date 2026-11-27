import sharp from "sharp"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const src = path.join(root, "public", "logo-cat-v3.png")

const catMeta = await sharp(src).metadata()
console.log("cat", catMeta.width, catMeta.height)

await sharp(src)
  .resize(32, 32, {
    fit: "contain",
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png()
  .toFile(path.join(root, "app", "icon.png"))

await sharp(src)
  .resize(180, 180, {
    fit: "contain",
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png()
  .toFile(path.join(root, "app", "apple-icon.png"))

await sharp(src)
  .resize(512, 512, {
    fit: "contain",
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png()
  .toFile(path.join(root, "public", "icon-512.png"))

const W = 1200
const H = 630
const catBuf = await sharp(src)
  .resize(340, 340, {
    fit: "contain",
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png()
  .toBuffer()

const svg = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1f4f52"/>
      <stop offset="100%" stop-color="#16383b"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <circle cx="980" cy="120" r="220" fill="#2a6569" opacity="0.35"/>
  <circle cx="140" cy="520" r="180" fill="#2a6569" opacity="0.25"/>
  <text x="72" y="210" font-family="Arial, Helvetica, sans-serif" font-size="72" font-weight="700" fill="#f4f1ea">artwurt.</text>
  <text x="72" y="290" font-family="Arial, Helvetica, sans-serif" font-size="34" fill="#d7e3e0">покраска и отделка</text>
  <text x="72" y="340" font-family="Arial, Helvetica, sans-serif" font-size="34" fill="#d7e3e0">в Ярославле</text>
  <text x="72" y="430" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#9bb8b6">фиксированная смета · гарантия 24 мес.</text>
  <text x="72" y="560" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#c5d7d4">artwurt.ru</text>
</svg>`)

const ogPath = path.join(root, "app", "opengraph-image.png")
await sharp(svg)
  .composite([{ input: catBuf, left: 780, top: 145 }])
  .png()
  .toFile(ogPath)

await sharp(ogPath).toFile(path.join(root, "app", "twitter-image.png"))
await sharp(ogPath)
  .jpeg({ quality: 90 })
  .toFile(path.join(root, "public", "og.jpg"))

console.log("done icons+og")
