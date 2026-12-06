import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, loadEnv, type Plugin } from 'vite'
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

/** Accepts "069 123 4567", "+355 69 123 4567" or "355691234567"; returns international digits. */
function normalizeWhatsAppNumber(raw: string): string {
  let digits = raw.replace(/\D/g, '')
  if (digits.startsWith('00')) digits = digits.slice(2)
  // Albanian national format (0 + 9 digits) → +355 international format.
  if (digits.startsWith('0') && digits.length === 10) digits = `355${digits.slice(1)}`
  return digits
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const whatsapp = normalizeWhatsAppNumber(env.VITE_WHATSAPP_NUMBER ?? '')
  if (!whatsapp) {
    console.warn('[La Tavola] VITE_WHATSAPP_NUMBER is not set in .env.local: WhatsApp buttons will not work.')
  }

  return {
    plugins: [react(), tailwindcss(), prerenderedPreview()],
    define: {
      __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
      // Only the encoded form is embedded in the bundle; the plain number never is.
      __WHATSAPP_B64__: JSON.stringify(whatsapp ? Buffer.from(whatsapp).toString('base64') : ''),
    },
  }
})
