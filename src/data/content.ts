import type { L } from '../i18n/lang'
import type { PhotoKey } from '../lib/images'

export interface SignatureDish {
  name: string
  origin: L
  description: L
  price: number
  photo: PhotoKey
  alt: L
}

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    name: 'Pappardelle al Ragù di Cinghiale',
    origin: { sq: 'Nga Toskana', en: 'From Tuscany' },
    description: {
      sq: 'Shirita të gjerë paste me vezë të prera me dorë, ragù derri të egër i zier tetë orë në Chianti, gremolata dhe Parmigiano.',
      en: 'Wide ribbons of hand-cut egg pasta, wild boar ragù braised for eight hours in Chianti, gremolata and Parmigiano.',
    },
    price: 28,
    photo: 'pappardelle',
    alt: {
      sq: 'Pappardelle me ragù mishi dhe majdanoz të freskët në një tas qeramike të errët',
      en: 'Pappardelle with rich meat ragù and fresh parsley in a dark ceramic bowl',
    },
  },
  {
    name: 'Spaghetti alle Vongole',
    origin: { sq: 'Nga Kampania', en: 'From Campania' },
    description: {
      sq: 'Spageti Gragnano të prera me bronz, me guaska Venus, verë të bardhë, hudhër, djegës kalabrez dhe majdanoz.',
      en: 'Bronze-cut Gragnano spaghetti tossed with Venus clams, white wine, garlic, Calabrian chilli and parsley.',
    },
    price: 26,
    photo: 'vongole',
    alt: {
      sq: 'Spageti me guaska, djegës dhe limon të shërbyera në një pjatë qeramike',
      en: 'Spaghetti with clams, chilli and lemon served on a pale ceramic plate',
    },
  },
  {
    name: 'Margherita DOP',
    origin: { sq: 'Nga Napoli', en: 'From Naples' },
    description: {
      sq: 'Brumi ynë 48-orësh, domate San Marzano, mocarelë bualli dhe borzilok, e pjekur në furrën me dru.',
      en: 'Our 48-hour dough, San Marzano tomatoes, buffalo mozzarella and basil, blistered in the wood-fired oven.',
    },
    price: 15,
    photo: 'margherita',
    alt: {
      sq: 'Pica Margherita e pjekur në furrë me dru me mocarelë bualli dhe borzilok të freskët',
      en: 'Wood-fired Margherita pizza with buffalo mozzarella and fresh basil',
    },
  },
]

export interface GalleryImage {
  photo: PhotoKey
  alt: L
  caption: L
  /** Layout hint for the asymmetric grid. */
  span: 'tall' | 'wide' | 'square' | 'large'
}

export const GALLERY: GalleryImage[] = [
  {
    photo: 'interiorWarm',
    alt: {
      sq: 'Sallë ngrënieje me dritë të ngrohtë, llamba të varura dhe kuzhinë të hapur',
      en: 'Warmly lit dining room with pendant lamps and an open kitchen',
    },
    caption: { sq: 'Salla në muzg', en: 'The dining room at dusk' },
    span: 'large',
  },
  {
    photo: 'chefPlating',
    alt: {
      sq: 'Kuzhinier duke shtruar me kujdes një pjatë me piskatore nën llamba bakri',
      en: 'Chef carefully plating a dish with tweezers under copper lamps',
    },
    caption: { sq: 'Saktësi në çdo pjatë', en: 'Precision at the pass' },
    span: 'tall',
  },
  {
    photo: 'cacioPepe',
    alt: {
      sq: 'Pjatë me spageti e mbuluar me Pecorino të grirë',
      en: 'Plate of spaghetti finished with grated Pecorino cheese',
    },
    caption: { sq: 'Cacio e pepe', en: 'Cacio e pepe' },
    span: 'square',
  },
  {
    photo: 'wineToast',
    alt: {
      sq: 'Mysafirë duke ngritur gotat me verë të kuqe për një dolli',
      en: 'Guests raising glasses of red wine in a toast',
    },
    caption: { sq: 'Gëzuar!', en: 'Salute' },
    span: 'square',
  },
  {
    photo: 'terrace',
    alt: {
      sq: 'Tarracë e mbuluar restoranti me tavolina të shtruara buzë liqenit në perëndim të diellit',
      en: 'Covered restaurant terrace with set tables overlooking a lake at golden hour',
    },
    caption: { sq: 'Tarraca verore', en: 'Summer terrace' },
    span: 'wide',
  },
  {
    photo: 'chefHands',
    alt: {
      sq: 'Kuzhinier duke grirë imët erëza të freskëta mbi një dërrasë të bardhë',
      en: 'Chef finely chopping fresh herbs on a white board',
    },
    caption: { sq: 'Mise en place', en: 'Mise en place' },
    span: 'tall',
  },
  {
    photo: 'pizzaProsciutto',
    alt: {
      sq: 'Pica e pjekur në furrë me dru me prosciutto duke u prerë dhe shërbyer',
      en: 'Wood-fired pizza topped with prosciutto being sliced and served',
    },
    caption: { sq: 'Nga furra me dru', en: 'From the wood-fired oven' },
    span: 'square',
  },
  {
    photo: 'guestsLaughing',
    alt: {
      sq: 'Mysafirë duke qeshur dhe duke ndarë pjata rreth një tavoline të gjallë',
      en: 'Guests laughing and sharing plates around a lively table',
    },
    caption: { sq: 'Një tavolinë mes miqsh', en: 'A table among friends' },
    span: 'wide',
  },
  {
    photo: 'tiramisu',
    alt: {
      sq: 'Një copë tiramisù e spërkatur me kakao',
      en: 'Slice of tiramisù dusted with cocoa',
    },
    caption: { sq: 'Tiramisù i shtëpisë', en: 'Tiramisù della casa' },
    span: 'square',
  },
]

export interface Testimonial {
  quote: L
  name: string
  detail: L
  rating: number
}

/** Sample reviews for demonstration purposes (labelled as such on the site). */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote: {
      sq: 'Vetëm cacio e pepe ia vlen udhëtimin: e butë, me piper dhe e ekuilibruar në mënyrë të përsosur. Shërbimi ishte i ngrohtë, pa qenë kurrë ndërhyrës. U ndjeva si në shtëpinë e një miku, nëse miku yt është një kuzhinier i shkëlqyer.',
      en: 'The cacio e pepe alone is worth the trip, silky, peppery and perfectly balanced. Service was warm without ever being intrusive. It felt like dining in a friend’s home, if your friend happened to be a brilliant chef.',
    },
    name: 'Sophie Laurent',
    detail: { sq: 'Darkë përvjetori · Paris', en: 'Anniversary dinner · Paris' },
    rating: 5,
  },
  {
    quote: {
      sq: 'E rezervuam La Tavola për një darkë me klientë dhe krijoi pikërisht atmosferën e duhur. Sallë elegante, një rekomandim i jashtëzakonshëm për Brunello dhe një ragù që ende e kujtoj një javë më vonë.',
      en: 'We booked La Tavola for a client dinner and it set exactly the right tone. Elegant room, an exceptional Brunello recommendation, and a ragù I’m still thinking about a week later.',
    },
    name: 'Marco Bianchi',
    detail: { sq: 'Darkë pune · Milano', en: 'Business dinner · Milan' },
    rating: 5,
  },
  {
    quote: {
      sq: 'Fëmijëve u pëlqeu pica, ne u mahnitëm nga vongole dhe tiramisù. Rrallë gjen një restorant kaq të rafinuar që e bën një familje me pesë veta të ndihet plotësisht rehat.',
      en: 'Our children loved the pizza, we loved the vongole and the tiramisù. Rare to find a restaurant this refined that also makes a family of five feel completely at ease.',
    },
    name: 'James & Hannah Whitfield',
    detail: { sq: 'Drekë familjare · Londër', en: 'Family lunch · London' },
    rating: 5,
  },
]
