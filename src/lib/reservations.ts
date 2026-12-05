import {
  CLOSED_WEEKDAYS,
  DINNER_SLOTS,
  LUNCH_SLOTS,
  MAX_ONLINE_PARTY,
  SUNDAY_LAST_SEATING,
} from '../data/site'

export interface ReservationRequest {
  name: string
  email: string
  phone: string
  date: string // YYYY-MM-DD
  time: string // HH:mm
  guests: number
  requests: string
}

export type ReservationErrors = Partial<Record<keyof ReservationRequest, string>>

export interface ReservationConfirmation {
  reference: string
  request: ReservationRequest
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

export function validateField<K extends keyof ReservationRequest>(
  field: K,
  value: ReservationRequest[K],
  all: ReservationRequest,
): string | undefined {
  switch (field) {
    case 'name': {
      const v = String(value).trim()
      if (!v) return 'Please enter your full name.'
      if (v.length < 2) return 'Your name looks a little short.'
      return
    }
    case 'email': {
      const v = String(value).trim()
      if (!v) return 'Please enter your email address.'
      if (!EMAIL_RE.test(v)) return 'Please enter a valid email, e.g. name@example.com.'
      return
    }
    case 'phone': {
      const v = String(value).trim()
      if (!v) return 'Please enter a phone number so we can reach you.'
      const digits = v.replace(/\D/g, '')
      if (!/^\+?[\d\s().-]+$/.test(v) || digits.length < 7 || digits.length > 15)
        return 'Please enter a valid phone number, including country code if outside Italy.'
      return
    }
    case 'date': {
      const d = parseLocalDate(String(value))
      if (!d) return 'Please choose a date.'
      const { min, max } = bookingWindow()
      if (d < min) return 'That date has already passed. Please choose a future date.'
      if (d > max) return `We accept online bookings up to ${BOOKING_WINDOW_DAYS} days ahead.`
      if (CLOSED_WEEKDAYS.includes(d.getDay())) return 'We are closed on Mondays. Please choose another day.'
      const { lunch, dinner } = slotsFor(String(value))
      if (lunch.length + dinner.length === 0) return 'No seatings remain today. Please choose another date.'
      return
    }
    case 'time': {
      const v = String(value)
      if (!v) return 'Please choose a time.'
      if (all.date) {
        const { lunch, dinner } = slotsFor(all.date)
        if (![...lunch, ...dinner].includes(v)) return 'That time is not available on the selected date.'
      }
      return
    }
    case 'guests': {
      const n = Number(value)
      if (!Number.isInteger(n) || n < 1) return 'Please select the number of guests.'
      if (n > MAX_ONLINE_PARTY)
        return `For parties larger than ${MAX_ONLINE_PARTY}, please call us so we can prepare your table.`
      return
    }
    case 'requests': {
      if (String(value).length > 500) return 'Please keep special requests under 500 characters.'
      return
    }
  }
}

export function validateReservation(data: ReservationRequest): ReservationErrors {
  const errors: ReservationErrors = {}
  ;(Object.keys(data) as (keyof ReservationRequest)[]).forEach((key) => {
    const msg = validateField(key, data[key], data)
    if (msg) errors[key] = msg
  })
  return errors
}

export class ReservationError extends Error {}

/**
 * SIMULATED reservation submission. No data leaves the browser.
 *
 * To go live, replace the body of this function with a call to your booking backend
 * or provider (e.g. a POST to `/api/reservations`, or the TheFork / OpenTable / Resy /
 * SevenRooms API) and map the provider's response to a `ReservationConfirmation`.
 * Keep server-side validation: client validation is for user experience only.
 */
export async function submitReservation(data: ReservationRequest): Promise<ReservationConfirmation> {
  await new Promise((resolve) => setTimeout(resolve, 1400))

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    throw new ReservationError(
      'You appear to be offline. Please check your connection and try again, or call us to book.',
    )
  }

  const errors = validateReservation(data)
  if (Object.keys(errors).length > 0) {
    throw new ReservationError('Some details need attention. Please review the highlighted fields.')
  }

  const reference = `LT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
  return { reference, request: data }
}
