/**
 * Static site generation: after `vite build` (client) and `vite build --ssr` (server entry),
 * render every route to its own HTML file with page-specific SEO metadata:
 *
 *   dist/index.html, dist/our-story/index.html, dist/menu/index.html, …
 *   dist/404.html, dist/sitemap.xml
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const { render, ROUTES, NOT_FOUND_META, SITE_URL, canonicalUrl } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
)

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function replaceOnce(html, pattern, replacement, label) {
  const found = typeof pattern === 'string' ? html.includes(pattern) : pattern.test(html)
  if (!found) throw new Error(`prerender: could not find ${label} in index.html`)
  // Function form: "$" sequences in the replacement are never treated as special patterns.
  return html.replace(pattern, () => replacement)
}

function page({ path: routePath, title, description, noindex = false }) {
  let html = template
  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(title)}</title>`, '<title>')
  html = replaceOnce(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeAttr(description)}" />`,
    'meta description',
  )
  html = replaceOnce(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
    'og:title',
  )
  html = replaceOnce(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    'og:description',
  )
  if (noindex) {
    html = html.replace(/\s*<link rel="canonical"[^>]*>/, '\n    <meta name="robots" content="noindex" />')
    html = html.replace(/\s*<meta property="og:url"[^>]*>/, '')
  } else {
    const url = canonicalUrl(routePath)
    html = replaceOnce(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`, 'canonical')
    html = replaceOnce(
      html,
      /<meta property="og:url" content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${url}" />`,
      'og:url',
    )
  }
  const app = render(routePath)
  return replaceOnce(html, '<div id="root"></div>', `<div id="root">${app}</div>`, 'root element')
}

for (const route of ROUTES) {
  const out = route.path === '/' ? path.join(dist, 'index.html') : path.join(dist, route.path.slice(1), 'index.html')
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, page(route))
  console.log(`  prerendered ${route.path.padEnd(14)} → ${path.relative(root, out)}`)
}

fs.writeFileSync(
  path.join(dist, '404.html'),
  page({ path: '/404', title: NOT_FOUND_META.title, description: NOT_FOUND_META.description, noindex: true }),
)
console.log('  prerendered 404            → dist/404.html')

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (r) => `  <url>
    <loc>${canonicalUrl(r.path)}</loc>
    <lastmod>${today}</lastmod>
    <priority>${r.path === '/' ? '1.0' : '0.8'}</priority>
  </url>`,
).join('\n')}
</urlset>
`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
console.log(`  wrote sitemap.xml (${ROUTES.length} URLs) and robots.txt`)

fs.rmSync(ssrDir, { recursive: true, force: true })
