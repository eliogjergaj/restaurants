import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <App path={window.location.pathname} />
  </StrictMode>
)

// Production pages are prerendered to HTML (see scripts/prerender.mjs): hydrate them.
// In development the root is empty, so render from scratch.
if (container.hasChildNodes()) hydrateRoot(container, app)
else createRoot(container).render(app)

// Honour a deep link such as /contact#map once the page has rendered.
if (window.location.hash) {
  const id = window.location.hash.slice(1)
  window.addEventListener('load', () => document.getElementById(id)?.scrollIntoView())
}
