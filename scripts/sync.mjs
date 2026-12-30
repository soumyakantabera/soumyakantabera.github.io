// Copies the documents of the projects from github.com/soumyakantabera/myprojects
// turns every page into a picture for the viewer, and reads the text of the READMEs.
// Use: npm run sync -- ../myprojects        (needs pdftoppm, from poppler-utils)
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { marked } from 'marked'
import sharp from 'sharp'

const from = path.resolve(process.argv[2] || '../myprojects')
const out = path.resolve('public/docs')
const pic = 'reports/pictures/'

const SOURCES = {
  alpivia: ['project-alpivia-budget-vs-actual', 'Alpivia', {
    'Power BI': ['power_bi_1_summary', 'power_bi_2_from_budget_to_actual', 'power_bi_3_clients', 'power_bi_4_costs'],
    Excel: ['excel_report', 'ledger_sheet'],
  }, 'excel/Alpivia_BvA_Pack.xlsm'],
  interpump: ['project-listed-company-model', 'Interpump', { Excel: ['control_sheet', 'checks_sheet'] }, 'excel/Interpump_Model.xlsx'],
  navaro: ['project-navaro-fpa-etl', 'Navaro', {
    'Power BI': ['power_bi_1_summary', 'power_bi_2_sales', 'power_bi_3_production_and_margin', 'power_bi_4_stock_and_customers', 'power_bi_5_data_quality'],
    Excel: ['checks_sheet'],
  }, 'excel/navaro_fpa_pack.xlsx'],
  ciclovia: ['project-ciclovia-etl-kpi', 'Ciclovia', {
    Dashboard: ['dashboard'],
    'Power BI': ['power_bi_1_summary', 'power_bi_2_shops', 'power_bi_3_products', 'power_bi_4_rain_and_points_to_check'],
  }],
  thesis: ['project-thesis-inventory-margins', 'Thesis', {}],
}

// ---- README -> sections
const REPO = 'https://github.com/soumyakantabera/myprojects'
const LEAVE_OUT = /^(Contents|Screenshots|Process maps|Power BI report|How to run)/
const slugOf = Object.fromEntries(Object.entries(SOURCES).map(([s, [f]]) => [f, s]))

function link(href, folder) {
  if (/^(https?:|mailto:)/.test(href)) return href
  const sibling = href.match(/^\.\.\/(project-[\w-]+)\/?$/)
  if (sibling && slugOf[sibling[1]]) return `../${slugOf[sibling[1]]}/`
  return `${REPO}/blob/main/${path.posix.normalize(`${folder}/${href}`)}`
}

let tables = 0
function html(md, folder) {
  let h = marked.parse(md.replace(/^!\[[^\]]*\]\([^)]*\)\s*$/gm, ''))
  h = h.replace(/<a href="([^"]*)"/g, (_, u) => {
    const to = link(u, folder)
    return to.startsWith('http') ? `<a href="${to}" target="_blank" rel="noopener"` : `<a href="${to}"`
  })
  return h.replace(/<table>/g, () => `<div class="table" tabindex="0" role="region" aria-label="Table ${++tables}"><table>`).replace(/<\/table>/g, '</table></div>').trim()
}

// "A[Text] --> B[Text]" lines become columns of steps, from left to right.
function flow(code) {
  const label = {}, edges = []
  for (const l of code.split('\n').slice(1)) {
    const ends = l.split(/-->/).map((p) => {
      const m = p.trim().match(/^(\w+)(?:\[\(?([^\])]+)\)?\])?$/)
      if (m?.[2]) label[m[1]] = m[2]
      return m?.[1]
    })
    if (ends.length === 2 && ends.every(Boolean)) edges.push(ends)
  }
  const level = Object.fromEntries(Object.keys(label).map((k) => [k, 0]))
  for (let i = 0; i < 20; i++) for (const [a, b] of edges) level[b] = Math.max(level[b], level[a] + 1)
  const cols = []
  for (const k of Object.keys(label)) (cols[level[k]] ||= []).push(label[k])
  return cols
}

function readme(folder) {
  tables = 0
  const md = fs.readFileSync(path.join(from, folder, 'README.md'), 'utf8').replace(/\r/g, '')
  const [head, ...rest] = md.split(/^## /m)
  const intro = html(head.replace(/^<.*$/gm, '').replace(/^The (one-pager|brochure) is the short version.*$/gm, ''), folder)
  const sections = rest.map((s) => {
    const title = s.slice(0, s.indexOf('\n')).trim()
    let body = s.slice(s.indexOf('\n')).replace(/^© .*$/gm, '')
    let steps
    body = body.replace(/```mermaid\n([\s\S]*?)```/g, (_, c) => { steps = flow(c); return '' })
    return { title, html: html(body, folder), ...(steps && { steps }) }
  }).filter((s) => !LEAVE_OUT.test(s.title))
  return { intro, sections }
}

if (!fs.existsSync(from)) throw new Error(`Folder not found: ${from}`)
fs.rmSync(out, { recursive: true, force: true })

async function save(file, dir, name) {
  const target = path.join(out, dir, name)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  const info = await sharp(file).resize({ width: 1300, withoutEnlargement: true }).webp({ quality: 80 }).toFile(target)
  return { src: `docs/${dir}/${name}`, w: info.width, h: info.height }
}

for (const [slug, [folder, prefix, pictures, workbook]] of Object.entries(SOURCES)) {
  const base = path.join(from, folder)
  const docs = []
  for (const [label, end] of [['One-pager', 'One_Pager'], ['Brochure', 'Brochure'], ['Slides', 'Deck']]) {
    const pdf = path.join(base, 'reports', `${prefix}_${end}.pdf`)
    if (!fs.existsSync(pdf)) continue
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pages-'))
    execFileSync('pdftoppm', ['-r', '160', '-png', pdf, path.join(tmp, 'p')])
    const pages = []
    for (const f of fs.readdirSync(tmp).sort()) pages.push(await save(path.join(tmp, f), slug, `${end.toLowerCase()}-${pages.length + 1}.webp`))
    fs.copyFileSync(pdf, path.join(out, slug, path.basename(pdf)))
    docs.push({ label, pages, open: `docs/${slug}/${path.basename(pdf)}` })
    fs.rmSync(tmp, { recursive: true })
  }
  for (const [label, names] of Object.entries(pictures)) {
    const pages = []
    for (const n of names) {
      // A picture that is not in myprojects can be in the folder pictures of this repo
      const file = [path.join(base, pic, `${n}.png`), `pictures/${slug}/${n}.png`].find((f) => fs.existsSync(f))
      pages.push(await save(file, slug, `${n}.webp`))
    }
    const doc = { label, pages, open: pages[0].src }
    if (label === 'Excel') { doc.open = `https://github.com/soumyakantabera/myprojects/raw/main/${folder}/${workbook}`; doc.download = true }
    if (label === 'Dashboard') {
      fs.copyFileSync(path.join(base, 'reports', `${prefix}_Dashboard.html`), path.join(out, slug, 'dashboard.html'))
      doc.open = `docs/${slug}/dashboard.html`
    }
    docs.push(doc)
  }
  fs.mkdirSync('src/content', { recursive: true })
  fs.writeFileSync(`src/content/${slug}.json`, JSON.stringify({ folder, workbook: workbook || null, ...readme(folder), docs }, null, 1) + '\n')
  console.log(slug, docs.map((d) => `${d.label} ${d.pages.length}`).join(', '))
}
