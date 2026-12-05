/**
 * Restaurant details.
 * IMPORTANT: La Tavola is a fictional restaurant. The address, phone number and
 * email below are placeholders and must be replaced with real details before launch.
 */

export const SITE = {
  name: 'La Tavola',
  tagline: 'Cucina Italiana Contemporanea',
  description:
    'Modern Italian dining in the heart of Rome. Traditional recipes, seasonal ingredients and contemporary craft, served with warmth since 2009.',
  address: {
    street: 'Via della Tavola 18',
    city: '00186 Roma, Italia',
    note: 'Fictional placeholder address',
  },
  /** Used for the "Get Directions" link and the click-to-load map. */
  mapQuery: 'Piazza Navona, Roma',
  phone: '+39 06 0000 0000',
  phoneHref: 'tel:+390600000000',
  email: 'reservations@latavola.example',
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
  },
  founded: 2009,
} as const

export interface OpeningHours {
  days: string
  short: string
  hours: string
  closed?: boolean
}

export const OPENING_HOURS: OpeningHours[] = [
  { days: 'Monday', short: 'Mon', hours: 'Closed', closed: true },
  { days: 'Tuesday – Thursday', short: 'Tue–Thu', hours: '12:00 – 23:00' },
  { days: 'Friday – Saturday', short: 'Fri–Sat', hours: '12:00 – 23:30' },
  { days: 'Sunday', short: 'Sun', hours: '12:00 – 22:00' },
]

/** Bookable seatings. Kitchen closes between lunch and dinner service. */
export const LUNCH_SLOTS = ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30']
export const DINNER_SLOTS = ['18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30']
/** Sunday dinner service ends earlier. */
export const SUNDAY_LAST_SEATING = '20:30'
/** 0 = Sunday … 6 = Saturday */
export const CLOSED_WEEKDAYS = [1]
export const MAX_ONLINE_PARTY = 10
