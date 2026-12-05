/**
 * Every page of the site, with the metadata used for <title>, meta description,
 * canonical URL, Open Graph tags and the generated sitemap.xml.
 *
 * SITE_URL is a placeholder domain: replace it with the real one before launch.
 */

export const SITE_URL = 'https://latavola.example'

export type RoutePath = '/' | '/our-story' | '/menu' | '/gallery' | '/reservations' | '/contact'

export interface RouteMeta {
  path: RoutePath
  label: string
  title: string
  description: string
}

export const ROUTES: RouteMeta[] = [
  {
    path: '/',
    label: 'Home',
    title: 'La Tavola: Modern Italian Restaurant & Fine Dining in Rome',
    description:
      'La Tavola is a modern Italian restaurant in the heart of Rome. Handmade pasta, wood-fired pizza and seasonal Italian cuisine. Reserve your table today.',
  },
  {
    path: '/our-story',
    label: 'Our Story',
    title: 'Our Story: Family, Tradition & Italian Craft | La Tavola',
    description:
      'Since 2009, chef Lorenzo Rinaldi has brought his grandmother’s Emilian recipes to Rome, made with fresh seasonal ingredients and presented with modern elegance.',
  },
  {
    path: '/menu',
    label: 'Menu',
    title: 'Menu: Antipasti, Handmade Pasta, Pizza & Desserts | La Tavola',
    description:
      'Explore the La Tavola menu: antipasti, pasta rolled by hand each morning, secondi, wood-fired pizza, Italian desserts, wines and cocktails. Prices in EUR.',
  },
  {
    path: '/gallery',
    label: 'Gallery',
    title: 'Gallery: Inside Our Kitchen & Dining Room | La Tavola',
    description:
      'Photos of La Tavola: the candlelit dining room, our chefs at work, signature dishes and the summer terrace in central Rome.',
  },
  {
    path: '/reservations',
    label: 'Reservations',
    title: 'Book a Table | La Tavola Italian Restaurant, Rome',
    description:
      'Reserve your table at La Tavola for lunch or dinner, Tuesday to Sunday. Book online for up to 10 guests, or call us for private dining and events.',
  },
  {
    path: '/contact',
    label: 'Contact',
    title: 'Contact, Opening Hours & Directions | La Tavola',
    description:
      'Find La Tavola near Piazza Navona in Rome. Address, phone, email, opening hours and directions to our restaurant.',
  },
]

export const NOT_FOUND_META = {
  title: 'Page Not Found | La Tavola',
  description: 'The page you are looking for could not be found.',
}

/** Normalises a pathname: no trailing slash (except root), no index.html. */
export function normalizePath(pathname: string): string {
  let p = pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '')
  if (p === '') p = '/'
  return p
}

export function findRoute(pathname: string): RouteMeta | undefined {
  const p = normalizePath(pathname)
  return ROUTES.find((r) => r.path === p)
}

export function canonicalUrl(path: string): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
}
