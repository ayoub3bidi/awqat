// Generates the extension icons. Geometry: Notion › Awqat › Design spec › Icon geometry (64×64 grid).
// Run with `pnpm icons` after changing anything below, then commit the PNGs.
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'

type Dots = [number, number][]

const CENTERED: Dots = [
  [19, 48],
  [20, 31],
  [32, 18],
  [44, 31],
  [45, 48],
]
// Toolbar arch, spread over the whole tile: the countdown badge only shows close to a prayer,
// so the arch doesn't need to keep the bottom free.
const RAISED: Dots = [
  [12, 50],
  [16, 27],
  [32, 12],
  [48, 27],
  [52, 50],
]
const PRAYERS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha']
const OUT = 'public/icon'

function svg(dots: Dots, r: number, rNext: number, next = -1) {
  const circles = dots.map(([cx, cy], i) =>
    i === next
      ? `<circle cx="${cx}" cy="${cy}" r="${rNext}" fill="#FAC775"/>`
      : `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/>`,
  )
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0F6E56"/>${circles.join('')}</svg>`
}

function write(name: string, size: number, source: string) {
  const png = new Resvg(source, { fitTo: { mode: 'width', value: size } }).render().asPng()
  writeFileSync(`${OUT}/${name}`, png)
  console.log(`${OUT}/${name}`)
}

mkdirSync(OUT, { recursive: true })
for (const size of [48, 128]) write(`${size}.png`, size, svg(CENTERED, 4, 4))
for (const [i, prayer] of PRAYERS.entries()) {
  write(`next-${prayer}-32.png`, 32, svg(RAISED, 5, 7, i))
  write(`next-${prayer}-16.png`, 16, svg(RAISED, 6, 7.5, i))
  // Notification icon: the app icon's arch with the prayer's dot lit, as in the popup header.
  write(`prayer-${prayer}-128.png`, 128, svg(CENTERED, 4, 6, i))
}

const count = readdirSync(OUT).filter((f) => f.endsWith('.png')).length
if (count !== 17) throw new Error(`Expected 17 icons in ${OUT}, found ${count}`)
