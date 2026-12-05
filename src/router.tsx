/**
 * A deliberately small client-side router (no dependency):
 * - real URLs via the History API (/menu, /gallery …)
 * - <Link> renders a normal <a href>, so crawlers and "open in new tab" work
 * - the server/prerender passes `initialPath`, the browser reads location.pathname
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ComponentProps,
  type MouseEvent,
} from 'react'
import { normalizePath } from './data/routes'

interface RouterValue {
  path: string
  navigate: (to: string) => void
}

const RouterContext = createContext<RouterValue>({ path: '/', navigate: () => {} })

function scrollToHash(hash: string) {
  const el = document.getElementById(hash)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function RouterProvider({ initialPath, children }: { initialPath: string; children: React.ReactNode }) {
  const [path, setPath] = useState(() => normalizePath(initialPath))

  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback(
    (to: string) => {
      const [rawPath, hash] = to.split('#')
      const target = normalizePath(rawPath || path)
      if (target !== path) {
        window.history.pushState(null, '', to)
        setPath(target)
        // New page: start at the top (or at the requested section once rendered).
        requestAnimationFrame(() => {
          if (hash) scrollToHash(hash)
          else window.scrollTo({ top: 0, behavior: 'instant' })
        })
      } else if (hash) {
        window.history.replaceState(null, '', to)
        scrollToHash(hash)
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    [path],
  )

  const value = useMemo(() => ({ path, navigate }), [path, navigate])
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  return useContext(RouterContext)
}

interface LinkProps extends ComponentProps<'a'> {
  to: string
}

/** Internal link: a real <a href> that navigates without a full page reload. */
export function Link({ to, onClick, target, ...rest }: LinkProps) {
  const { navigate } = useRouter()
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || target) return
    e.preventDefault()
    navigate(to)
  }
  return <a href={to} target={target} onClick={handle} {...rest} />
}
