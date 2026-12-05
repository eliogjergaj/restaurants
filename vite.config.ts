import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Makes `vite preview` serve the prerendered pages the way a production static host does:
 *   /menu          → dist/menu/index.html
 *   /unknown-page  → dist/404.html with HTTP status 404
 * (Without this, preview falls back to the home page HTML for every clean URL.)
 */
function prerenderedPreview(): Plugin {
  let outDir = 'dist'
  return {
    name: 'prerendered-preview',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = (req.url ?? '/').split('?')[0]
        if (url === '/' || path.extname(url)) return next()
        const page = path.join(outDir, url.replace(/\/+$/, ''), 'index.html')
        if (fs.existsSync(page)) {
          req.url = `${url.replace(/\/+$/, '')}/index.html`
          return next()
        }
        const notFound = path.join(outDir, '404.html')
        if (!fs.existsSync(notFound)) return next()
        res.statusCode = 404
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(fs.readFileSync(notFound))
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), prerenderedPreview()],
  define: {
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
})
