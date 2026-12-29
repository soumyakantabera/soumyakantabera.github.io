// Writes one ready HTML file for each page.
import fs from 'node:fs'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const { render, routes } = await import(pathToFileURL(path.resolve('.ssr/entry-server.js')))
const page = fs.readFileSync('dist/index.html', 'utf8')

for (const route of routes) {
  const { head, body, root } = render(route)
  const html = page.replace('<!--head-->', () => head).replace('<!--body-->', () => body).replace(/(src|href)="\.\/assets\//g, `$1="${root}assets/`)
  fs.mkdirSync(`dist/${route}`, { recursive: true })
  fs.writeFileSync(`dist/${route}index.html`, html)
}
fs.rmSync('.ssr', { recursive: true })
console.log(`${routes.length} pages written`)
