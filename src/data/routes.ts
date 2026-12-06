/**
 * Every page of the site in both languages, with the metadata used for <title>,
 * meta description, canonical URL, hreflang alternates and the generated sitemap.xml.
 *
 * Albanian (primary) lives at the root, English under /en.
 * SITE_URL is a placeholder domain: replace it with the real one before launch.
 */
import type { L, Lang } from '../i18n/lang'

export const SITE_URL = 'https://latavola.example'

export type PageKey = 'home' | 'story' | 'menu' | 'gallery' | 'reservations' | 'contact'

export const PAGE_KEYS: PageKey[] = ['home', 'story', 'menu', 'gallery', 'reservations', 'contact']

export const PATHS: Record<Lang, Record<PageKey, string>> = {
  sq: {
    home: '/',
    story: '/historia',
    menu: '/menuja',
    gallery: '/galeria',
    reservations: '/rezervime',
    contact: '/kontakt',
  },
  en: {
    home: '/en',
    story: '/en/our-story',
    menu: '/en/menu',
    gallery: '/en/gallery',
    reservations: '/en/reservations',
    contact: '/en/contact',
  },
}

export interface PageMeta {
  label: L
  title: L
  description: L
}

export const PAGE_META: Record<PageKey, PageMeta> = {
  home: {
    label: { sq: 'Kryefaqja', en: 'Home' },
    title: {
      sq: 'La Tavola: Restorant Italian Modern & Fine Dining në Romë',
      en: 'La Tavola: Modern Italian Restaurant & Fine Dining in Rome',
    },
    description: {
      sq: 'La Tavola është një restorant italian modern në zemër të Romës. Pasta e bërë me dorë, pica në furrë me dru dhe kuzhinë sezonale italiane. Rezervoni tavolinën tuaj sot.',
      en: 'La Tavola is a modern Italian restaurant in the heart of Rome. Handmade pasta, wood-fired pizza and seasonal Italian cuisine. Reserve your table today.',
    },
  },
  story: {
    label: { sq: 'Historia', en: 'Our Story' },
    title: {
      sq: 'Historia Jonë: Familje, Traditë dhe Mjeshtëri Italiane | La Tavola',
      en: 'Our Story: Family, Tradition & Italian Craft | La Tavola',
    },
    description: {
      sq: 'Që nga viti 2009, shefi Lorenzo Rinaldi sjell në Romë recetat e gjyshes nga Emilia-Romagna, me përbërës të freskët sezonalë dhe prezantim modern.',
      en: 'Since 2009, chef Lorenzo Rinaldi has brought his grandmother’s Emilian recipes to Rome, made with fresh seasonal ingredients and presented with modern elegance.',
    },
  },
  menu: {
    label: { sq: 'Menuja', en: 'Menu' },
    title: {
      sq: 'Menuja: Antipasta, Pasta e Bërë me Dorë, Pica dhe Ëmbëlsira | La Tavola',
      en: 'Menu: Antipasti, Handmade Pasta, Pizza & Desserts | La Tavola',
    },
    description: {
      sq: 'Zbuloni menunë e La Tavola: antipasta, pasta e hapur me dorë çdo mëngjes, pjata kryesore, pica në furrë me dru, ëmbëlsira italiane, verëra dhe kokteje. Çmimet në EUR.',
      en: 'Explore the La Tavola menu: antipasti, pasta rolled by hand each morning, main courses, wood-fired pizza, Italian desserts, wines and cocktails. Prices in EUR.',
    },
  },
  gallery: {
    label: { sq: 'Galeria', en: 'Gallery' },
    title: {
      sq: 'Galeria: Kuzhina dhe Salla Jonë | La Tavola',
      en: 'Gallery: Inside Our Kitchen & Dining Room | La Tavola',
    },
    description: {
      sq: 'Fotografi nga La Tavola: salla me dritë qirinjsh, kuzhinierët në punë, pjatat tona të veçanta dhe tarraca verore në qendër të Romës.',
      en: 'Photos of La Tavola: the candlelit dining room, our chefs at work, signature dishes and the summer terrace in central Rome.',
    },
  },
  reservations: {
    label: { sq: 'Rezervime', en: 'Reservations' },
    title: {
      sq: 'Rezervoni një Tavolinë | La Tavola, Restorant Italian në Romë',
      en: 'Book a Table | La Tavola Italian Restaurant, Rome',
    },
    description: {
      sq: 'Rezervoni tavolinën tuaj në La Tavola për drekë ose darkë, nga e marta deri të dielën. Rezervim i shpejtë online me WhatsApp ose me email.',
      en: 'Reserve your table at La Tavola for lunch or dinner, Tuesday to Sunday. Book online in moments via WhatsApp or email.',
    },
  },
  contact: {
    label: { sq: 'Kontakt', en: 'Contact' },
    title: {
      sq: 'Kontakt, Orari dhe Si të Na Gjeni | La Tavola',
      en: 'Contact, Opening Hours & Directions | La Tavola',
    },
    description: {
      sq: 'Na gjeni pranë Piazza Navona në Romë. Adresa, orari i punës, udhëzimet dhe mënyrat për të na kontaktuar.',
      en: 'Find La Tavola near Piazza Navona in Rome. Address, opening hours, directions and ways to get in touch.',
    },
  },
}

export const NOT_FOUND_META: { title: L; description: L } = {
  title: { sq: 'Faqja nuk u gjet | La Tavola', en: 'Page Not Found | La Tavola' },
  description: {
    sq: 'Faqja që kërkoni nuk u gjet.',
    en: 'The page you are looking for could not be found.',
  },
}

/** Normalises a pathname: no trailing slash (except root), no index.html. */
export function normalizePath(pathname: string): string {
  let p = pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '')
  if (p === '') p = '/'
  return p
}

export interface RouteMatch {
  lang: Lang
  page: PageKey
  path: string
}

/** Finds the page and language for a pathname, or null for an unknown URL. */
export function matchRoute(pathname: string): RouteMatch | null {
  const p = normalizePath(pathname)
  for (const lang of Object.keys(PATHS) as Lang[]) {
    for (const page of PAGE_KEYS) {
      if (PATHS[lang][page] === p) return { lang, page, path: p }
    }
  }
  return null
}

export function canonicalUrl(path: string): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
}
