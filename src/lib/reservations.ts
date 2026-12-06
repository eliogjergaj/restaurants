import {
  CLOSED_WEEKDAYS,
  DINNER_SLOTS,
  LUNCH_SLOTS,
  MAX_ONLINE_PARTY,
  SUNDAY_LAST_SEATING,
} from '../data/site'
import { LOCALE, type Lang } from '../i18n/lang'
import { UI, type Dict } from '../i18n/ui'
import { openWhatsApp, sendEmail } from './contact'

/** How the guest sends the request. */
export type ReservationMethod = 'whatsapp' | 'email'

export interface ReservationRequest {
  name: string
  email: string
  phone: string
  date: string // YYYY-MM-DD
  time: string // HH:mm
  guests: number
  requests: string
}

export type ReservationField = keyof ReservationRequest
export type ErrorKey = keyof Dict['reservations']['errors']
export type ReservationErrors = Partial<Record<ReservationField, ErrorKey>>

/** Fields shown, and validated, for each method. WhatsApp already identifies the guest. */
export const FIELDS_BY_METHOD: Record<ReservationMethod, ReservationField[]> = {
  whatsapp: ['name', 'date', 'time', 'guests', 'requests'],
  email: ['name', 'email', 'phone', 'date', 'time', 'guests', 'requests'],
}

const BOOKING_WINDOW_DAYS = 90
const MIN_LEAD_MINUTES = 60

/** Parses a YYYY-MM-DD string as a local date (no timezone shift). */
export function parseLocalDate(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!m) return null
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
  return Number.isNaN(d.getTime()) ? null : d
}

export function toInputDate(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

// Albanian names are spelled out here because many browsers (Chrome included) ship
// without Albanian locale data and silently fall back to English in Intl.
const SQ_WEEKDAYS = ['e diel', 'e hënë', 'e martë', 'e mërkurë', 'e enjte', 'e premte', 'e shtunë']
const SQ_MONTHS = ['janar', 'shkurt', 'mars', 'prill', 'maj', 'qershor', 'korrik', 'gusht', 'shtator', 'tetor', 'nëntor', 'dhjetor']

/** e.g. "e premte, 11 dhjetor 2026" / "Friday 11 December 2026". */
export function formatLongDate(value: string, lang: Lang): string {
  const d = parseLocalDate(value)
  if (!d) return value
  if (lang === 'sq') return `${SQ_WEEKDAYS[d.getDay()]}, ${d.getDate()} ${SQ_MONTHS[d.getMonth()]} ${d.getFullYear()}`
  return d.toLocaleDateString(LOCALE[lang], { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

export function bookingWindow() {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const max = new Date(today)
  max.setDate(max.getDate() + BOOKING_WINDOW_DAYS)
  return { min: today, max }
}

/** Seatings available for a given date, grouped by service. */
export function slotsFor(dateValue: string, now = new Date()): { lunch: string[]; dinner: string[] } {
  const date = parseLocalDate(dateValue)
  if (!date) return { lunch: LUNCH_SLOTS, dinner: DINNER_SLOTS }
  if (CLOSED_WEEKDAYS.includes(date.getDay())) return { lunch: [], dinner: [] }

  let dinner = DINNER_SLOTS
  if (date.getDay() === 0) dinner = dinner.filter((t) => t <= SUNDAY_LAST_SEATING)

  const isToday = toInputDate(now) === dateValue
  if (!isToday) return { lunch: LUNCH_SLOTS, dinner }

  const cutoff = now.getHours() * 60 + now.getMinutes() + MIN_LEAD_MINUTES
  const later = (t: string) => {
    const [h, m] = t.split(':').map(Number)
    return h * 60 + m >= cutoff
  }
  return { lunch: LUNCH_SLOTS.filter(later), dinner: dinner.filter(later) }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Returns the error key for a field, or undefined when the value is valid. */
export function validateField(
  field: ReservationField,
  data: ReservationRequest,
): ErrorKey | undefined {
  const value = data[field]
  switch (field) {
    case 'name': {
      const v = String(value).trim()
      if (!v) return 'nameRequired'
      if (v.length < 2) return 'nameShort'
      return
    }
    case 'email': {
      const v = String(value).trim()
      if (!v) return 'emailRequired'
      if (!EMAIL_RE.test(v)) return 'emailInvalid'
      return
    }
    case 'phone': {
      const v = String(value).trim()
      if (!v) return 'phoneRequired'
      const digits = v.replace(/\D/g, '')
      if (!/^\+?[\d\s().-]+$/.test(v) || digits.length < 7 || digits.length > 15) return 'phoneInvalid'
      return
    }
    case 'date': {
      const d = parseLocalDate(String(value))
      if (!d) return 'dateRequired'
      const { min, max } = bookingWindow()
      if (d < min) return 'datePast'
      if (d > max) return 'dateTooFar'
      if (CLOSED_WEEKDAYS.includes(d.getDay())) return 'dateClosed'
      const { lunch, dinner } = slotsFor(String(value))
      if (lunch.length + dinner.length === 0) return 'dateNoSlots'
      return
    }
    case 'time': {
      const v = String(value)
      if (!v) return 'timeRequired'
      if (data.date) {
        const { lunch, dinner } = slotsFor(data.date)
        if (![...lunch, ...dinner].includes(v)) return 'timeUnavailable'
      }
      return
    }
    case 'guests': {
      const n = Number(value)
      if (!Number.isInteger(n) || n < 1) return 'guestsRequired'
      if (n > MAX_ONLINE_PARTY) return 'guestsTooMany'
      return
    }
    case 'requests': {
      if (String(value).length > 500) return 'requestsTooLong'
      return
    }
  }
}

export function validateReservation(data: ReservationRequest, method: ReservationMethod): ReservationErrors {
  const errors: ReservationErrors = {}
  for (const field of FIELDS_BY_METHOD[method]) {
    const key = validateField(field, data)
    if (key) errors[field] = key
  }
  return errors
}

/** Short reference that both the guest and the restaurant can quote. */
export function createReference(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let ref = ''
  for (let i = 0; i < 6; i++) ref += alphabet[Math.floor(Math.random() * alphabet.length)]
  return `LT-${ref}`
}

/** WhatsApp message, written in the guest's language. *Asterisks* render as bold in WhatsApp. */
export function buildWhatsAppMessage(data: ReservationRequest, lang: Lang, reference: string): string {
  const m = UI[lang].reservations.message
  const guestWord = data.guests === 1 ? UI[lang].reservations.guestOne : UI[lang].reservations.guestMany
  const lines = [
    m.greeting,
    '',
    `*${m.heading} · La Tavola*`,
    `${m.name}: ${data.name.trim()}`,
    `${m.date}: ${formatLongDate(data.date, lang)}`,
    `${m.time}: ${data.time}`,
    `${m.guests}: ${data.guests} ${guestWord}`,
  ]
  if (data.requests.trim()) lines.push(`${m.requests}: ${data.requests.trim()}`)
  lines.push(`${m.reference}: ${reference}`, '', m.thanks)
  return lines.join('\n')
}

export function sendReservationViaWhatsApp(data: ReservationRequest, lang: Lang, reference: string): void {
  openWhatsApp(buildWhatsAppMessage(data, lang, reference))
}

/** Email to the restaurant. Always written in Albanian for the staff, noting the guest's language. */
export async function sendReservationViaEmail(
  data: ReservationRequest,
  lang: Lang,
  reference: string,
): Promise<void> {
  const people = `${data.guests} ${data.guests === 1 ? 'person' : 'persona'}`
  await sendEmail({
    subject: `Rezervim i ri: ${data.name.trim()} · ${formatLongDate(data.date, 'sq')}, ora ${data.time} · ${people}`,
    replyTo: data.email.trim(),
    fields: {
      Referenca: reference,
      Emri: data.name.trim(),
      Email: data.email.trim(),
      Telefoni: data.phone.trim(),
      Data: formatLongDate(data.date, 'sq'),
      Ora: data.time,
      Persona: String(data.guests),
      'Kërkesa të veçanta': data.requests.trim() || '-',
      'Gjuha e klientit': lang === 'sq' ? 'Shqip' : 'Anglisht',
    },
  })
}
