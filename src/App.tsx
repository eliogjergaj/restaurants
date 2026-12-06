import { useEffect, useRef, useState, type ComponentType } from 'react'
import { MotionConfig } from 'motion/react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { BackToTop } from './components/BackToTop'
import { RouterProvider, useRouter } from './router'
import { canonicalUrl, matchRoute, NOT_FOUND_META, PAGE_META, PATHS, type PageKey } from './data/routes'
import { DEFAULT_LANG, LANGS, LOCALE, OG_LOCALE } from './i18n/lang'
import { UI } from './i18n/ui'
import {
  ContactPage,
  GalleryPage,
  HomePage,
  MenuPage,
  NotFoundPage,
  ReservationsPage,
  StoryPage,
} from './pages'

const PAGES: Record<PageKey, ComponentType> = {
  home: HomePage,
  story: StoryPage,
  menu: MenuPage,
  gallery: GalleryPage,
  reservations: ReservationsPage,
  contact: ContactPage,
}

function setAttr(selector: string, attr: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value)
}

/**
 * Keeps <html lang>, <title>, description, canonical, hreflang and Open Graph tags in sync
 * during client-side navigation (the prerendered HTML already has them for first load).
 */
function useDocumentMeta(path: string) {
  const [announcement, setAnnouncement] = useState('')
  const first = useRef(true)

  useEffect(() => {
    const match = matchRoute(path)
    const lang = match?.lang ?? DEFAULT_LANG
    const meta = match ? PAGE_META[match.page] : null
    const title = meta ? meta.title[lang] : NOT_FOUND_META.title[lang]
    const description = meta ? meta.description[lang] : NOT_FOUND_META.description[lang]

    document.documentElement.lang = LOCALE[lang].split('-')[0]
    document.title = title
    setAttr('meta[name="description"]', 'content', description)
    setAttr('meta[property="og:title"]', 'content', title)
    setAttr('meta[property="og:description"]', 'content', description)
    setAttr('meta[property="og:locale"]', 'content', OG_LOCALE[lang])
    if (match) {
      setAttr('link[rel="canonical"]', 'href', canonicalUrl(match.path))
      setAttr('meta[property="og:url"]', 'content', canonicalUrl(match.path))
      for (const l of LANGS) {
        setAttr(`link[rel="alternate"][hreflang="${l}"]`, 'href', canonicalUrl(PATHS[l][match.page]))
      }
      setAttr('link[rel="alternate"][hreflang="x-default"]', 'href', canonicalUrl(PATHS[DEFAULT_LANG][match.page]))
    }

    // Announce page changes to screen readers (not on the initial load).
    if (first.current) first.current = false
    else setAnnouncement(UI[lang].pageAnnounce(meta ? meta.label[lang] : NOT_FOUND_META.title[lang]))
  }, [path])

  return announcement
}

function Shell() {
  const { path } = useRouter()
  const match = matchRoute(path)
  const Page = match ? PAGES[match.page] : NotFoundPage
  const t = UI[match?.lang ?? DEFAULT_LANG]
  const announcement = useDocumentMeta(path)

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only z-[100] bg-gold px-4 py-3 text-sm text-charcoal focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t.skip}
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
