/**
 * Static site generation: after `vite build` (client) and `vite build --ssr` (server entry),
 * render every page in every language to its own HTML file with page-specific SEO metadata:
 *
 *   dist/index.html, dist/menuja/index.html, …          (Albanian, primary)
 *   dist/en/index.html, dist/en/menu/index.html, …      (English)
 *   dist/404.html, dist/sitemap.xml, dist/robots.txt
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const { render, PATHS, PAGE_KEYS, PAGE_META, NOT_FOUND_META, SITE_URL, canonicalUrl, LANGS, DEFAULT_LANG, LOCALE, OG_LOCALE } =
  await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

// Preload the fonts used above the fold so they are ready at first paint (no layout shift
// when the fallback font is swapped). File names carry a content hash, so look them up.
const CRITICAL_FONTS = [
  /^cormorant-garamond-latin-400-normal-.*\.woff2$/,
  /^cormorant-garamond-latin-400-italic-.*\.woff2$/,
  /^manrope-latin-wght-normal-.*\.woff2$/,
]
const assetFiles = fs.readdirSync(path.join(dist, 'assets'))
const fontPreloads = CRITICAL_FONTS.map((re) => {
  const file = assetFiles.find((f) => re.test(f))
  if (!file) throw new Error(`prerender: critical font not found for ${re}`)
  return `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`
})

const template = fs
  .readFileSync(path.join(dist, 'index.html'), 'utf8')
  .replace('<link rel="preconnect" href="https://images.unsplash.com" />', (m) => `${m}\n    ${fontPreloads.join('\n    ')}`)
if (!template.includes('rel="preload"')) throw new Error('prerender: could not insert font preloads')

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function replaceOnce(html, pattern, replacement, label) {
  const found = typeof pattern === 'string' ? html.includes(pattern) : pattern.test(html)
  if (!found) throw new Error(`prerender: could not find ${label} in index.html`)
  // Function form: "$" sequences in the replacement are never treated as special patterns.
  return html.replace(pattern, () => replacement)
}

function page({ lang, pagePath, alternates, title, description, noindex = false }) {
  let html = template
  html = replaceOnce(html, /<html lang="[^"]*">/, `<html lang="${LOCALE[lang].split('-')[0]}">`, '<html lang>')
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
  const otherLocales = LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}" />`)
  html = replaceOnce(
    html,
    /<meta property="og:locale" content="[^"]*" \/>\s*<meta property="og:locale:alternate" content="[^"]*" \/>/,
    [`<meta property="og:locale" content="${OG_LOCALE[lang]}" />`, ...otherLocales].join('\n    '),
    'og:locale',
  )

  // hreflang block: replaced with this page's language versions, or removed for the 404 page.
  const hreflangPattern = /<link rel="alternate" hreflang="sq"[^>]*>\s*<link rel="alternate" hreflang="en"[^>]*>\s*<link rel="alternate" hreflang="x-default"[^>]*>/
  if (noindex) {
    html = replaceOnce(html, hreflangPattern, '', 'hreflang links')
    html = html.replace(/\s*<link rel="canonical"[^>]*>/, '\n    <meta name="robots" content="noindex" />')
    html = html.replace(/\s*<meta property="og:url"[^>]*>/, '')
  } else {
    const links = [
      ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${canonicalUrl(alternates[l])}" />`),
      `<link rel="alternate" hreflang="x-default" href="${canonicalUrl(alternates[DEFAULT_LANG])}" />`,
    ]
    html = replaceOnce(html, hreflangPattern, links.join('\n    '), 'hreflang links')
    const url = canonicalUrl(pagePath)
    html = replaceOnce(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`, 'canonical')
    html = replaceOnce(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`, 'og:url')
  }

  const app = render(pagePath)
  return replaceOnce(html, '<div id="root"></div>', `<div id="root">${app}</div>`, 'root element')
}

function outFile(pagePath) {
  return pagePath === '/' ? path.join(dist, 'index.html') : path.join(dist, pagePath.slice(1), 'index.html')
}

let count = 0
for (const lang of LANGS) {
  for (const key of PAGE_KEYS) {
    const pagePath = PATHS[lang][key]
    const alternates = Object.fromEntries(LANGS.map((l) => [l, PATHS[l][key]]))
    const file = outFile(pagePath)
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(
      file,
      page({ lang, pagePath, alternates, title: PAGE_META[key].title[lang], description: PAGE_META[key].description[lang] }),
    )
    count++
    console.log(`  prerendered ${lang} ${pagePath.padEnd(18)} → ${path.relative(root, file)}`)
  }
}

fs.writeFileSync(
  path.join(dist, '404.html'),
  page({
    lang: DEFAULT_LANG,
    pagePath: '/404',
    title: NOT_FOUND_META.title[DEFAULT_LANG],
    description: NOT_FOUND_META.description[DEFAULT_LANG],
    noindex: true,
  }),
)
console.log(`  prerendered 404                  → dist/404.html`)

const today = new Date().toISOString().slice(0, 10)
const urls = []
for (const key of PAGE_KEYS) {
  for (const lang of LANGS) {
    const links = [
      ...LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${canonicalUrl(PATHS[l][key])}" />`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${canonicalUrl(PATHS[DEFAULT_LANG][key])}" />`,
    ]
    urls.push(`  <url>
    <loc>${canonicalUrl(PATHS[lang][key])}</loc>
${links.join('\n')}
    <lastmod>${today}</lastmod>
    <priority>${key === 'home' ? (lang === DEFAULT_LANG ? '1.0' : '0.9') : '0.8'}</priority>
  </url>`)
  }
}
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`,
)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
console.log(`  wrote sitemap.xml (${urls.length} URLs) and robots.txt — ${count} pages`)

fs.rmSync(ssrDir, { recursive: true, force: true })
