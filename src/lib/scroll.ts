/** Smoothly scrolls to a section and keeps the URL hash in sync without a jump. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  const url = id === 'home' ? window.location.pathname : `#${id}`
  history.replaceState(null, '', url)
}
