import fs from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const list = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /\.(svg|png|jpe?g|webp)$/i.test(f)) : [])

// In "npm run dev" the pages are rendered on request.
const pages = {
  name: 'pages',
  apply: 'serve',
  configureServer(server) {
    return () => server.middlewares.use(async (req, res, next) => {
      try {
        const route = req.originalUrl.split(/[?#]/)[0].replace(/^\//, '').replace(/index\.html$/, '')
        const { render, routes } = await server.ssrLoadModule('/src/entry-server.jsx')
        if (!routes.includes(route)) return next()
        const { head, body } = render(route, '/')
        const html = fs.readFileSync('index.html', 'utf8').replace('<!--head-->', () => head).replace('<!--body-->', () => body)
        res.setHeader('Content-Type', 'text/html')
        res.end(await server.transformIndexHtml(req.originalUrl, html))
      } catch (e) { next(e) }
    })
  },
}

// Relative paths: the same build works on any GitHub Pages address.
export default defineConfig({
  base: './',
  plugins: [react(), pages],
  define: { __FILES__: JSON.stringify({ logos: list('public/logos'), photo: list('public/photo') }) },
})
