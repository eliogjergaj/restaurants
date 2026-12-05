import { useEffect, useRef, useState, type ComponentType } from 'react'
import { MotionConfig } from 'motion/react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { BackToTop } from './components/BackToTop'
import { RouterProvider, useRouter } from './router'
import { canonicalUrl, findRoute, NOT_FOUND_META, type RoutePath } from './data/routes'
import {
  ContactPage,
  GalleryPage,
  HomePage,
  MenuPage,
  NotFoundPage,
  ReservationsPage,
  StoryPage,
} from './pages'

const PAGES: Record<RoutePath, ComponentType> = {
  '/': HomePage,
  '/our-story': StoryPage,
  '/menu': MenuPage,
  '/gallery': GalleryPage,
  '/reservations': ReservationsPage,
  '/contact': ContactPage,
}

function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value)
}

/** Keeps <title>, description, canonical and Open Graph tags in sync on client-side navigation. */
function useDocumentMeta(path: string) {
  const [announcement, setAnnouncement] = useState('')
  const first = useRef(true)

  useEffect(() => {
    const route = findRoute(path)
    const title = route?.title ?? NOT_FOUND_META.title
    const description = route?.description ?? NOT_FOUND_META.description
    document.title = title
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    if (route) {
      setMeta('link[rel="canonical"]', 'href', canonicalUrl(route.path))
      setMeta('meta[property="og:url"]', 'content', canonicalUrl(route.path))
    }
    // Announce page changes to screen readers (not on the initial load).
    if (first.current) first.current = false
    else setAnnouncement(route ? `${route.label} page` : 'Page not found')
  }, [path])

  return announcement
}

function Shell() {
  const { path } = useRouter()
  const route = findRoute(path)
  const Page = route ? PAGES[route.path] : NotFoundPage
  const announcement = useDocumentMeta(path)

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only z-[100] bg-gold px-4 py-3 text-sm text-charcoal focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Page key={path} />
      </main>
      <Footer />
      <BackToTop />
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </MotionConfig>
  )
}

export default function App({ path }: { path: string }) {
  return (
    <RouterProvider initialPath={path}>
      <Shell />
    </RouterProvider>
  )
}
