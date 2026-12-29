import { renderToString } from 'react-dom/server'
import Home from './pages/Home.jsx'
import Project from './pages/Project.jsx'
import { intro, name, role, site } from './data/profile.js'
import { projects } from './data/projects.js'

const content = import.meta.glob('./content/*.json', { eager: true, import: 'default' })

export const routes = ['', ...projects.map((p) => `projects/${p.slug}/`)]

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function render(route, rootOverride) {
  const p = projects.find((x) => route === `projects/${x.slug}/`)
  const root = rootOverride ?? (p ? '../../' : './')
  const title = p ? `${p.name} | ${name}` : `${name} | ${role}`
  const text = p ? `${p.line} ${p.lead}` : intro
  const head = `<title>${esc(title)}</title>
<meta name="description" content="${esc(text)}">
<link rel="canonical" href="${site}${route}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(text)}">
<meta property="og:url" content="${site}${route}">
<meta property="og:image" content="${site}share.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="${root}favicon.svg">`
  const page = p ? <Project slug={p.slug} content={content[`./content/${p.slug}.json`]} root={root} /> : <Home root={root} />
  return { head, root, body: renderToString(page) }
}
