import type { PhotoKey } from '../lib/images'

export interface SignatureDish {
  name: string
  italian: string
  description: string
  price: number
  photo: PhotoKey
  alt: string
}

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    name: 'Pappardelle al Ragù di Cinghiale',
    italian: 'From Tuscany',
    description:
      'Wide ribbons of hand-cut egg pasta, wild boar ragù braised for eight hours in Chianti, gremolata and Parmigiano.',
    price: 28,
    photo: 'pappardelle',
    alt: 'Pappardelle with rich meat ragù and fresh parsley in a dark ceramic bowl',
  },
  {
    name: 'Spaghetti alle Vongole',
    italian: 'From Campania',
    description:
      'Bronze-cut Gragnano spaghetti tossed with Venus clams, white wine, garlic, Calabrian chilli and parsley.',
    price: 26,
    photo: 'vongole',
    alt: 'Spaghetti with clams, chilli and lemon served on a pale ceramic plate',
  },
  {
    name: 'Margherita DOP',
    italian: 'From Naples',
    description:
      'Our 48-hour dough, San Marzano tomatoes, buffalo mozzarella and basil, blistered in the wood-fired oven.',
    price: 15,
    photo: 'margherita',
    alt: 'Wood-fired Margherita pizza with buffalo mozzarella and fresh basil',
  },
]

export interface GalleryImage {
  photo: PhotoKey
  alt: string
  caption: string
  /** Layout hint for the asymmetric grid. */
  span: 'tall' | 'wide' | 'square' | 'large'
}

export const GALLERY: GalleryImage[] = [
  {
    photo: 'interiorWarm',
    alt: 'Warmly lit dining room with pendant lamps and an open kitchen',
    caption: 'The dining room at dusk',
    span: 'large',
  },
  {
    photo: 'chefPlating',
    alt: 'Chef carefully plating a dish with tweezers under copper lamps',
    caption: 'Precision at the pass',
    span: 'tall',
  },
  {
    photo: 'cacioPepe',
    alt: 'Plate of spaghetti finished with grated Pecorino cheese',
    caption: 'Cacio e pepe',
    span: 'square',
  },
  {
    photo: 'wineToast',
    alt: 'Guests raising glasses of red wine in a toast',
    caption: 'Salute',
    span: 'square',
  },
  {
    photo: 'terrace',
    alt: 'Covered restaurant terrace with set tables overlooking a lake at golden hour',
    caption: 'Summer terrace',
    span: 'wide',
  },
  {
    photo: 'chefHands',
    alt: 'Chef finely chopping fresh herbs on a white board',
    caption: 'Mise en place',
    span: 'tall',
  },
  {
    photo: 'pizzaProsciutto',
    alt: 'Wood-fired pizza topped with prosciutto being sliced and served',
    caption: 'From the wood-fired oven',
    span: 'square',
  },
  {
    photo: 'guestsLaughing',
    alt: 'Guests laughing and sharing plates around a lively table',
    caption: 'A table among friends',
    span: 'wide',
  },
  {
    photo: 'tiramisu',
    alt: 'Slice of tiramisù dusted with cocoa',
    caption: 'Tiramisù della casa',
    span: 'square',
  },
]

export interface Testimonial {
  quote: string
  name: string
  detail: string
  rating: number
}

/** Sample reviews for demonstration purposes. */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'The cacio e pepe alone is worth the trip, silky, peppery and perfectly balanced. Service was warm without ever being intrusive. It felt like dining in a friend’s home, if your friend happened to be a brilliant chef.',
    name: 'Sophie Laurent',
    detail: 'Anniversary dinner · Paris',
    rating: 5,
  },
  {
    quote:
      'We booked La Tavola for a client dinner and it set exactly the right tone. Elegant room, an exceptional Brunello recommendation, and a ragù I’m still thinking about a week later.',
    name: 'Marco Bianchi',
    detail: 'Business dinner · Milan',
    rating: 5,
  },
  {
    quote:
      'Our children loved the pizza, we loved the vongole and the tiramisù. Rare to find a restaurant this refined that also makes a family of five feel completely at ease.',
    name: 'James & Hannah Whitfield',
    detail: 'Family lunch · London',
    rating: 5,
  },
]
