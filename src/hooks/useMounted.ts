import { useEffect, useState } from 'react'

/**
 * False during prerendering and the first (hydration) render, true afterwards.
 * Use it for anything that depends on the browser or the current date/time,
 * so the prerendered HTML and the first client render match exactly.
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted
}
