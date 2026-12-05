/**
 * Server entry used only at build time by scripts/prerender.mjs to turn each
 * route into static HTML that search engines can read without running JavaScript.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

export { ROUTES, NOT_FOUND_META, SITE_URL, canonicalUrl } from './data/routes'

export function render(path: string): string {
  return renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>,
  )
}
