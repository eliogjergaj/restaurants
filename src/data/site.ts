/**
 * Restaurant details.
 *
 * The street address is an example and should be replaced before launch.
 * There is deliberately NO phone number or email address here: guests reach the
 * restaurant through WhatsApp and the reservation form, configured privately in
 * src/lib/contact.ts, so those details are never displayed on the site.
 */
import type { L } from '../i18n/lang'

export const SITE = {
  name: 'La Tavola',
  description: {
    sq: 'Kuzhinë italiane moderne në zemër të Romës. Receta tradicionale, përbërës sezonalë dhe mjeshtëri bashkëkohore, të shërbyera me ngrohtësi që nga viti 2009.',
    en: 'Modern Italian dining in the heart of Rome. Traditional recipes, seasonal ingredients and contemporary craft, served with warmth since 2009.',
  } satisfies L,
  address: {
    street: 'Via della Tavola 18',
    city: '00186 Roma, Italia',
    note: { sq: 'Adresë shembull', en: 'Example address' } satisfies L,
  },
  /** Used for the "Get Directions" link and the click-to-load map. */
  mapQuery: 'Piazza Navona, Roma',
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
  },
  founded: 2009,
} as const

export interface OpeningHours {
  days: L
  short: L
  hours: L
  closed?: boolean
}

export const OPENING_HOURS: OpeningHours[] = [
  {
    days: { sq: 'E hënë', en: 'Monday' },
    short: { sq: 'Hën', en: 'Mon' },
    hours: { sq: 'Mbyllur', en: 'Closed' },
    closed: true,
  },
  {
    days: { sq: 'E martë – E enjte', en: 'Tuesday – Thursday' },
    short: { sq: 'Mar–Enj', en: 'Tue–Thu' },
    hours: { sq: '12:00 – 23:00', en: '12:00 – 23:00' },
  },
  {
    days: { sq: 'E premte – E shtunë', en: 'Friday – Saturday' },
    short: { sq: 'Pre–Sht', en: 'Fri–Sat' },
    hours: { sq: '12:00 – 23:30', en: '12:00 – 23:30' },
  },
  {
    days: { sq: 'E diel', en: 'Sunday' },
    short: { sq: 'Die', en: 'Sun' },
    hours: { sq: '12:00 – 22:00', en: '12:00 – 22:00' },
  },
]

/** Bookable seatings. Kitchen closes between lunch and dinner service. */
export const LUNCH_SLOTS = ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30']
export const DINNER_SLOTS = ['18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30']
/** Sunday dinner service ends earlier. */
export const SUNDAY_LAST_SEATING = '20:30'
/** 0 = Sunday … 6 = Saturday */
export const CLOSED_WEEKDAYS = [1]
export const MAX_ONLINE_PARTY = 10
