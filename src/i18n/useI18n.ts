import { useRouter } from '../router'
import { matchRoute, PATHS, type PageKey } from '../data/routes'
import { DEFAULT_LANG, LOCALE, type L, type Lang } from './lang'
import { UI } from './ui'

/**
 * Current language (derived from the URL, so prerendered HTML and the browser always agree),
 * its interface dictionary and helpers for localized content and links.
 * Unknown URLs (404) use the primary language.
 */
export function useI18n() {
  const { path } = useRouter()
  const match = matchRoute(path)
  const lang: Lang = match?.lang ?? DEFAULT_LANG

  return {
    lang,
    locale: LOCALE[lang],
    t: UI[lang],
    /** Current page, or null on the 404 page. */
    page: match?.page ?? null,
    /** Picks the current language's value from a localized field. */
    pick: <T>(value: L<T>): T => value[lang],
    /** URL of a page in the current language. */
    to: (page: PageKey) => PATHS[lang][page],
    /** URL of the current page in another language (home for the 404 page). */
    switchTo: (target: Lang) => PATHS[target][match?.page ?? 'home'],
  }
}
