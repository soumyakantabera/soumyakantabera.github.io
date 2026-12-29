// Draws the pictures of the profile README from the same data, icons and charts
// as the site. Text becomes shapes, because GitHub does not load fonts in pictures.
import fs from 'node:fs'
import opentype from 'opentype.js'
import { renderToStaticMarkup } from 'react-dom/server'
import sharp from 'sharp'
import Chart from '../src/components/Charts.jsx'
import Icon from '../src/components/Icon.jsx'
import { certificates } from '../src/data/certificates.js'
import { facts, name, path, role, tools } from '../src/data/profile.js'
import { projects } from '../src/data/projects.js'

// The profile README is in the repo soumyakantabera, in a folder next to this one
const OUT = '../soumyakantabera/assets/readme'
fs.mkdirSync(`${OUT}/logos`, { recursive: true })
const font = Object.fromEntries([400, 500, 600].map((w) => {
  const b = fs.readFileSync(`node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-${w}-normal.woff`)
  return [w, opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength))]
}))
const C = { back: '#14264A', panel: '#1F3864', light: '#DAE3F3', gold: '#FFD966', rule: '#40588A', white: '#FFFFFF' }

const width = (s, size, w = 400, track = 0) => font[w].getAdvanceWidth(s, size) + track * size * s.length
function text(s, x, y, size, { w = 400, c = C.white, a = 'start', track = 0 } = {}) {
  const at = x - (a === 'end' ? width(s, size, w, track) : a === 'middle' ? width(s, size, w, track) / 2 : 0)
  return `<path fill="${c}" d="${font[w].getPath(s, at, y, size, { letterSpacing: track }).toPathData(1)}"/>`
}
// Lines of about the same length, so that no word stands alone
function wrap(s, max, size, w) {
  const n = greedy(s, max, size, w).length
  while (n > 1 && greedy(s, max - 8, size, w).length === n) max -= 8
  return greedy(s, max, size, w)
}
function greedy(s, max, size, w) {
  const lines = ['']
  for (const word of s.split(' ')) {
    const next = `${lines.at(-1)} ${word}`.trim()
    if (width(next, size, w) > max && lines.at(-1)) lines.push(word)
    else lines[lines.length - 1] = next
  }
  return lines
}
const rect = (x, y, w, h, c, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${more}/>`
const icon = (n, x, y, size, c = C.white) => `<g color="${c}" transform="translate(${x} ${y})">${renderToStaticMarkup(<Icon name={n} size={size} />)}</g>`
async function logo(n, x, y, size) {
  const file = ['svg', 'png'].map((e) => `public/logos/${n}.${e}`).find((f) => fs.existsSync(f))
  const box = n === 'florence' ? 0.92 : 0.72
  const png = await sharp(file, { density: 300 }).resize({ width: Math.round(size * 3 * box), height: Math.round(size * 3 * box), fit: 'inside' }).png({ palette: true }).toBuffer()
  const m = await sharp(png).metadata()
  const w = m.width / 3, h = m.height / 3
  return `${rect(x, y, size, size, C.white)}<image x="${x + (size - w) / 2}" y="${y + (size - h) / 2}" width="${w}" height="${h}" href="data:image/png;base64,${png.toString('base64')}"/>`
}
// The chart of the site, with its text turned into shapes
function chart(n, x, y, size) {
  const svg = renderToStaticMarkup(<Chart name={n} wide={size} narrow={size} />).match(/<svg[\s\S]*?<\/svg>/)[0]
  const inside = svg.replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/<text x="([\d.-]+)" y="([\d.-]+)" font-size="([\d.]+)" text-anchor="(\w+)" font-weight="(\d+)" fill="(#\w+)">([^<]*)<\/text>/g,
    (_, tx, ty, s, a, w, c, t) => text(t, +tx, +ty, +s, { w: +w, c, a }))
  if (inside.includes('<text')) throw new Error(`Text left in the chart ${n}`)
  return `<g transform="translate(${x} ${y})">${inside}</g>`
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const save = (file, w, h, title, body) => fs.writeFileSync(`${OUT}/${file}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"><title>${esc(title)}</title>${body}</svg>\n`)

// Header, for a computer and for a phone
async function banner(file, W, phone) {
  const pad = phone ? 28 : 48
  const big = phone ? 58 : 88
  let y = pad + big * 0.76
  let o = ''
  for (const part of phone ? name.split(' ') : [name]) { o += text(part, pad - big * 0.05, y, big, { track: -0.04 }); y += big }
  y -= big * 0.44
  for (const l of wrap(role, W - pad * 2, phone ? 21 : 26, 500)) { o += text(l, pad, y, phone ? 21 : 26, { w: 500, c: C.light }); y += 28 }
  y += 4
  o += rect(pad, y, W - pad * 2, 1, C.rule)
  y += 30
  const cols = phone ? 1 : 2, gap = 36, cw = (W - pad * 2 - gap * (cols - 1)) / cols, s = 17
  for (let i = 0; i < facts.length; i += cols) {
    const row = facts.slice(i, i + cols).map((f) => wrap(f.text, cw - 46, s, 400))
    row.forEach((lines, j) => {
      const x = pad + j * (cw + gap)
      o += icon(facts[i + j].icon, x, y - 5, 32) + text(facts[i + j].title, x + 46, y + 9, s, { w: 600 })
      lines.forEach((l, k) => { o += text(l, x + 46, y + 32 + k * 23, s, { c: C.light }) })
    })
    y += 32 + Math.max(...row.map((l) => l.length)) * 23 + 10
  }
  y += phone ? 0 : 4
  const tc = phone ? 2 : 4, tw = (W - pad * 2) / tc, rows = Math.ceil(tools.length / tc), th = rows * 58 + 22
  o += rect(0, y, W, th + (phone ? 6 : 10), C.panel)
  for (const [i, t] of tools.entries()) {
    const x = pad + (i % tc) * tw, ty = y + 19 + Math.floor(i / tc) * 58
    o += await logo(t.logo, x, ty, 44) + text(t.name, x + 56, ty + (phone ? 28 : 18), 17, { w: 600 })
    if (!phone) o += text(t.text, x + 56, ty + 39, 14.5, { c: C.light })
  }
  y += th + (phone ? 6 : 10)
  save(file, W, y, `${name}. ${role}. ${facts.map((f) => `${f.title}: ${f.text}`).join('. ')}. Tools: ${tools.map((t) => t.name).join(', ')}.`, rect(0, 0, W, y, C.back) + o)
}
await banner('header', 1000, false)
await banner('header_phone', 440, true)

function button(file, label, ic, white) {
  const w = Math.round(width(label, 16, 500) + 72), c = white ? C.panel : C.white
  save(file, w, 46, label, rect(0, 0, w, 46, white ? C.white : C.back) + (white ? rect(0.75, 0.75, w - 1.5, 44.5, 'none', `stroke="${C.back}" stroke-width="1.5"`) : '') + icon(ic, 20, 12, 22, c) + text(label, 52, 28.5, 16, { w: 500, c }))
}
button('button_website', 'See my website', 'arrow-square-out')
button('button_contact', 'Contact', 'envelope-simple', true)
button('button_linkedin', 'LinkedIn', 'linkedin', true)

// One card for each project, and one for the website
const W = 420, H = 440, P = 26
for (const p of projects) {
  let o = rect(0, 0, W, H, C.panel) + text(p.name, P, 46, 23, { w: 600 }) + icon(p.icon, W - P - 34, 22, 34, C.light)
  wrap(p.line, W - P * 2, 16.5, 400).forEach((l, i) => { o += text(l, P, 76 + i * 23, 16.5) })
  o += text(p.figure, P - 1, 156, 42, { w: 500, c: p.alert ? C.gold : C.white, track: -0.03 })
  o += text(p.unit, P + width(p.figure, 42, 500, -0.03) + 10, 156, 15, { c: C.light })
  o += chart(p.chart, P, 178, [W - P * 2, 186])
  for (const [i, t] of p.tools.entries()) o += await logo(t, P + i * 42, H - 54, 34)
  const more = 'Read the project', mw = width(more, 16, 500)
  o += text(more, W - P, H - 32, 16, { w: 500, a: 'end' }) + rect(W - P - mw, H - 27, mw, 1.2, C.white)
  save(`card_${p.slug}`, W, H, `${p.name}: ${p.line} ${p.figure} ${p.unit}.`, o)
}
{
  let o = rect(0, 0, W, H, C.back) + text('My website', P, 46, 23, { w: 600 }) + icon('arrow-square-out', W - P - 34, 22, 34, C.light)
  let y = 78
  for (const l of wrap('Each project has its own page. There you can read or open:', W - P * 2, 16.5, 400)) { o += text(l, P, y, 16.5); y += 24 }
  y += 14
  for (const [ic, t, s] of [['chart-line-down', 'The findings', 'with the charts'], ['microsoft-excel-logo', 'The Excel workbooks', 'every sheet, in the browser'], ['chart-bar', 'The Power BI pages', 'of three projects'], ['certificate', 'The certificates', 'and the courses inside them']]) {
    o += rect(P, y, W - P * 2, 1, C.rule) + icon(ic, P, y + 14, 32) + text(t, P + 48, y + 26, 16.5, { w: 600 }) + text(s, P + 48, y + 47, 15, { c: C.light })
    y += 62
  }
  const more = 'Open the website', mw = width(more, 16, 500)
  o += text(more, W - P, H - 32, 16, { w: 500, a: 'end' }) + rect(W - P - mw, H - 27, mw, 1.2, C.white)
  save('card_website', W, H, 'My website: each project with its findings, the Excel workbooks, the Power BI pages and the certificates.', o)
}

// Square tiles
for (const n of new Set([...certificates.map((c) => c.logo), 'florence'])) save(`logos/${n}`, 56, 56, n, await logo(n, 0, 0, 56) + rect(0.5, 0.5, 55, 55, 'none', 'stroke="#D0D7DE"'))
for (const s of path.filter((x) => x.icon)) save(`logos/${s.icon}`, 56, 56, s.title, rect(0, 0, 56, 56, C.panel) + icon(s.icon, 10, 10, 36))
save('view', 40, 40, 'View certificate', rect(0, 0, 40, 40, C.panel) + icon('certificate', 7, 7, 26))
console.log(fs.readdirSync(OUT).length - 1, 'pictures,', fs.readdirSync(`${OUT}/logos`).length, 'tiles')
