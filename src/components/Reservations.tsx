import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CalendarDays, CircleAlert, CircleCheck, Clock, Info, LoaderCircle, Minus, Plus, Users } from 'lucide-react'
import { MAX_ONLINE_PARTY, OPENING_HOURS, SITE } from '../data/site'
import {
  bookingWindow,
  parseLocalDate,
  ReservationError,
  slotsFor,
  submitReservation,
  toInputDate,
  validateField,
  validateReservation,
  type ReservationConfirmation,
  type ReservationErrors,
  type ReservationRequest,
} from '../lib/reservations'
import { Photo } from './ui/Photo'
import { Reveal } from './ui/Reveal'
import { Button } from './ui/Button'
import { Field, inputClass } from './reservations/Field'
import { useMounted } from '../hooks/useMounted'

const EMPTY: ReservationRequest = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  guests: 2,
  requests: '',
}

const FIELD_ORDER: (keyof ReservationRequest)[] = ['name', 'email', 'phone', 'date', 'time', 'guests', 'requests']

type Status = 'idle' | 'submitting' | 'success' | 'error'

function formatLongDate(value: string) {
  const d = parseLocalDate(value)
  return d
    ? d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    : value
}

export function Reservations() {
  const [data, setData] = useState<ReservationRequest>(EMPTY)
  const [errors, setErrors] = useState<ReservationErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof ReservationRequest, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverError, setServerError] = useState('')
  const [confirmation, setConfirmation] = useState<ReservationConfirmation | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)

  // Date limits depend on "today", so they are set in the browser, never baked into the HTML.
  const mounted = useMounted()
  const { min, max } = useMemo(() => bookingWindow(), [])
  const slots = slotsFor(data.date)
  const noSlots = data.date !== '' && slots.lunch.length + slots.dinner.length === 0

  const update = <K extends keyof ReservationRequest>(field: K, value: ReservationRequest[K]) => {
    const next = { ...data, [field]: value }
    // Clear a time that is no longer offered for the newly chosen date.
    if (field === 'date' && next.time) {
      const s = slotsFor(String(value))
      if (![...s.lunch, ...s.dinner].includes(next.time)) next.time = ''
    }
    setData(next)
    // Re-validate fields already visited or showing an error, so messages update as the guest types.
    setErrors((prev) => {
      const out = { ...prev }
      for (const k of FIELD_ORDER) {
        if (touched[k] || prev[k]) out[k] = validateField(k, next[k], next)
      }
      return out
    })
    if (status === 'error' && serverError) setStatus('idle')
  }

  const onChange =
    (field: Exclude<keyof ReservationRequest, 'guests'>) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      update(field, e.target.value)

  const onBlur = (field: keyof ReservationRequest) => () => {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validateField(field, data[field], data) }))
  }

  const describedBy = (field: keyof ReservationRequest, hasHint = false) =>
    errors[field] ? `${field}-error` : hasHint ? `${field}-hint` : undefined

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const found = validateReservation(data)
    setErrors(found)
    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])))
    const firstInvalid = FIELD_ORDER.find((f) => found[f])
    if (firstInvalid) {
      setStatus('error')
      setServerError('')
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
      el?.focus()
      return
    }

    setStatus('submitting')
    setServerError('')
    try {
      const result = await submitReservation(data)
      setConfirmation(result)
      setStatus('success')
      requestAnimationFrame(() => resultRef.current?.focus())
    } catch (err) {
      setStatus('error')
      setServerError(
        err instanceof ReservationError
          ? err.message
          : 'Something went wrong while sending your request. Please try again or call us.',
      )
    }
  }

  const reset = () => {
    setData(EMPTY)
    setErrors({})
    setTouched({})
    setConfirmation(null)
    setStatus('idle')
    setServerError('')
  }

  const errorCount = Object.values(errors).filter(Boolean).length
  const submitting = status === 'submitting'

  return (
    <section
      id="reservations"
      aria-labelledby="reservations-title"
      className="grain relative isolate overflow-hidden bg-charcoal py-24 sm:py-28 lg:py-36"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <Photo photo="interiorWindow" alt="" sizes="100vw" className="h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-linear-to-br from-charcoal via-charcoal/85 to-olive-deep/70" />
      </div>

      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Intro & practical information */}
        <div className="lg:col-span-5 lg:pr-6">
          <Reveal>
            <p className="eyebrow flex items-center gap-4">
              <span aria-hidden className="h-px w-8 bg-gold/70" />
              Reservations
            </p>
            <h2 id="reservations-title" className="display mt-6 text-[2.6rem] text-ivory sm:text-6xl lg:text-[4.2rem]">
              Reserve <em className="text-beige">Your Table</em>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-ivory/65">
              Whether it is an intimate dinner for two or a long Sunday lunch with family, we would be delighted to
              welcome you. Book online, and we will confirm your table by email.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <h3 className="eyebrow">Opening Hours</h3>
              <dl className="mt-5 space-y-2.5 text-sm">
                {OPENING_HOURS.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4 border-b border-ivory/10 pb-2.5">
                    <dt className="text-ivory/60">{h.days}</dt>
                    <dd className={`whitespace-nowrap ${h.closed ? 'text-ivory/40 italic' : 'text-ivory'}`}>{h.hours}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-ivory/45">
                Lunch seatings 12:00–14:30 · Dinner seatings 18:30–21:30
              </p>
            </div>
            <div>
              <h3 className="eyebrow">Large Parties &amp; Events</h3>
              <p className="mt-5 text-sm leading-relaxed text-ivory/65">
                For groups of more than {MAX_ONLINE_PARTY}, private dining or special occasions, please contact us
                directly.
              </p>
              <a href={SITE.phoneHref} className="link-line mt-4 inline-block font-serif text-2xl text-ivory">
                {SITE.phone}
              </a>
              <a href={`mailto:${SITE.email}`} className="link-line mt-1 block w-fit text-sm text-gold">
                {SITE.email}
              </a>
            </div>
          </Reveal>
        </div>

        {/* Form panel */}
        <Reveal delay={0.15} className="lg:col-span-7">
          <div className="relative bg-ivory px-6 py-10 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <span aria-hidden className="pointer-events-none absolute inset-3 border border-gold/25" />

            <AnimatePresence mode="wait" initial={false}>
              {status === 'success' && confirmation ? (
                <motion.div
                  key="success"
                  ref={resultRef}
                  tabIndex={-1}
                  role="status"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative py-6 text-center focus:outline-none"
                >
                  <CircleCheck aria-hidden className="mx-auto size-12 text-olive" strokeWidth={1} />
                  <p className="eyebrow mt-6">Request received</p>
                  <h3 className="display mt-4 text-4xl text-charcoal sm:text-5xl">
                    Grazie, {confirmation.request.name.trim().split(' ')[0]}.
                  </h3>
                  <p className="mx-auto mt-5 max-w-md leading-relaxed text-muted">
                    Your table request has been received. In a live setup, a confirmation would now be sent to{' '}
                    <strong className="font-medium text-charcoal">{confirmation.request.email}</strong>.
                  </p>

                  <dl className="mx-auto mt-10 grid max-w-lg grid-cols-1 border-y border-charcoal/10 text-left sm:grid-cols-3">
                    <div className="flex items-center gap-3 border-b border-charcoal/10 py-4 sm:block sm:border-b-0 sm:border-r sm:px-5 sm:py-5">
                      <dt className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                        <CalendarDays aria-hidden className="size-3.5 text-gold" strokeWidth={1.5} /> Date
                      </dt>
                      <dd className="font-serif text-lg text-charcoal sm:mt-1">
                        {formatLongDate(confirmation.request.date)}
                      </dd>
                    </div>
                    <div className="flex items-center gap-3 border-b border-charcoal/10 py-4 sm:block sm:border-b-0 sm:border-r sm:px-5 sm:py-5">
                      <dt className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                        <Clock aria-hidden className="size-3.5 text-gold" strokeWidth={1.5} /> Time
                      </dt>
                      <dd className="font-serif text-lg text-charcoal sm:mt-1">{confirmation.request.time}</dd>
                    </div>
                    <div className="flex items-center gap-3 py-4 sm:block sm:px-5 sm:py-5">
                      <dt className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                        <Users aria-hidden className="size-3.5 text-gold" strokeWidth={1.5} /> Guests
                      </dt>
                      <dd className="font-serif text-lg text-charcoal sm:mt-1">
                        {confirmation.request.guests} {confirmation.request.guests === 1 ? 'guest' : 'guests'}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-6 text-sm text-muted">
                    Reference <span className="font-semibold tracking-wider text-charcoal">{confirmation.reference}</span>
                  </p>
                  <p className="mx-auto mt-6 flex max-w-md items-start justify-center gap-2 text-left text-xs leading-relaxed text-muted">
                    <Info aria-hidden className="mt-0.5 size-3.5 shrink-0 text-gold" strokeWidth={1.5} />
                    Demo mode: this reservation was simulated and no booking was made. No data was sent anywhere.
                  </p>
                  <Button variant="outline-dark" className="mt-8" onClick={reset}>
                    Make Another Reservation
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  noValidate
                  onSubmit={onSubmit}
                  aria-labelledby="form-title"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="relative"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <h3 id="form-title" className="font-serif text-3xl text-charcoal sm:text-[2.2rem]">
                      Book a Table
                    </h3>
                    <p className="text-xs text-muted">
                      <span className="text-gold">*</span> Required fields
                    </p>
                  </div>

                  <p className="mt-5 flex items-start gap-2.5 border-l-2 border-gold bg-beige/25 px-4 py-3 text-[0.78rem] leading-relaxed text-ink/80">
                    <Info aria-hidden className="mt-0.5 size-3.5 shrink-0 text-gold" strokeWidth={1.75} />
                    <span>
                      <strong className="font-semibold">Demo booking form.</strong> Reservations are simulated in the
                      browser and are not sent to the restaurant until a booking system is connected.
                    </span>
                  </p>

                  <AnimatePresence>
                    {status === 'error' && (serverError || errorCount > 0) && (
                      <motion.div
                        role="alert"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-5 flex items-start gap-2.5 border-l-2 border-error bg-error/8 px-4 py-3 text-[0.82rem] leading-relaxed text-error">
                          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
                          {serverError ||
                            `Please review ${errorCount === 1 ? 'the highlighted field' : `the ${errorCount} highlighted fields`} below.`}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <fieldset disabled={submitting} className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                    <legend className="sr-only">Your details and booking</legend>

                    <Field id="name" label="Full name" error={errors.name} className="sm:col-span-2">
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Giulia Romano"
                        value={data.name}
                        onChange={onChange('name')}
                        onBlur={onBlur('name')}
                        aria-invalid={!!errors.name}
                        aria-describedby={describedBy('name')}
                        aria-required="true"
                        className={inputClass(!!errors.name)}
                      />
                    </Field>

                    <Field id="email" label="Email" error={errors.email}>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="giulia@example.com"
                        value={data.email}
                        onChange={onChange('email')}
                        onBlur={onBlur('email')}
                        aria-invalid={!!errors.email}
                        aria-describedby={describedBy('email')}
                        aria-required="true"
                        className={inputClass(!!errors.email)}
                      />
                    </Field>

                    <Field id="phone" label="Phone number" error={errors.phone}>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+39 333 123 4567"
                        value={data.phone}
                        onChange={onChange('phone')}
                        onBlur={onBlur('phone')}
                        aria-invalid={!!errors.phone}
                        aria-describedby={describedBy('phone')}
                        aria-required="true"
                        className={inputClass(!!errors.phone)}
                      />
                    </Field>

                    <Field id="date" label="Date" error={errors.date} hint="Closed on Mondays">
                      <input
                        id="date"
                        name="date"
                        type="date"
                        min={mounted ? toInputDate(min) : undefined}
                        max={mounted ? toInputDate(max) : undefined}
                        value={data.date}
                        onChange={onChange('date')}
                        onBlur={onBlur('date')}
                        aria-invalid={!!errors.date}
                        aria-describedby={describedBy('date', true)}
                        aria-required="true"
                        className={`${inputClass(!!errors.date)} min-h-[3.1rem] [color-scheme:light] ${data.date ? '' : 'text-charcoal/40'}`}
                      />
                    </Field>

                    <Field
                      id="time"
                      label="Time"
                      error={errors.time}
                      hint={noSlots ? 'No seatings available on this date' : data.date ? undefined : 'Choose a date to see availability'}
                    >
                      <div className="relative">
                        <select
                          id="time"
                          name="time"
                          value={data.time}
                          onChange={onChange('time')}
                          onBlur={onBlur('time')}
                          disabled={noSlots}
                          aria-invalid={!!errors.time}
                          aria-describedby={describedBy('time', true)}
                          aria-required="true"
                          className={`${inputClass(!!errors.time)} cursor-pointer pr-8 ${data.time ? '' : 'text-charcoal/40'}`}
                        >
                          <option value="">Select a time</option>
                          {slots.lunch.length > 0 && (
                            <optgroup label="Lunch">
                              {slots.lunch.map((t) => (
                                <option key={t} value={t}>
                                  {t}
                                </option>
                              ))}
                            </optgroup>
                          )}
                          {slots.dinner.length > 0 && (
                            <optgroup label="Dinner">
                              {slots.dinner.map((t) => (
                                <option key={t} value={t}>
                                  {t}
                                </option>
                              ))}
                            </optgroup>
                          )}
                        </select>
                        <Clock
                          aria-hidden
                          className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-charcoal/50"
                          strokeWidth={1.25}
                        />
                      </div>
                    </Field>

                    <Field
                      id="guests"
                      label="Number of guests"
                      error={errors.guests}
                      hint={`Up to ${MAX_ONLINE_PARTY} guests online`}
                      className="sm:col-span-2"
                    >
                      <div className="mt-2 flex items-center justify-between border-b border-charcoal/25 py-1.5">
                        <button
                          type="button"
                          onClick={() => update('guests', Math.max(1, data.guests - 1))}
                          disabled={data.guests <= 1}
                          aria-label="Decrease number of guests"
                          className="flex size-11 cursor-pointer items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <Minus className="size-4" strokeWidth={1.25} />
                        </button>
                        <div className="flex items-baseline gap-2">
                          <input
                            id="guests"
                            name="guests"
                            type="number"
                            inputMode="numeric"
                            min={1}
                            max={MAX_ONLINE_PARTY}
                            value={data.guests}
                            onChange={(e) => update('guests', Math.max(0, Math.floor(Number(e.target.value) || 0)))}
                            onBlur={onBlur('guests')}
                            aria-invalid={!!errors.guests}
                            aria-describedby={describedBy('guests', true)}
                            className="w-12 appearance-none bg-transparent text-center font-serif text-3xl text-charcoal focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [-moz-appearance:textfield]"
                          />
                          <span aria-hidden className="text-sm text-muted">
                            {data.guests === 1 ? 'guest' : 'guests'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => update('guests', Math.min(MAX_ONLINE_PARTY, data.guests + 1))}
                          disabled={data.guests >= MAX_ONLINE_PARTY}
                          aria-label="Increase number of guests"
                          className="flex size-11 cursor-pointer items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <Plus className="size-4" strokeWidth={1.25} />
                        </button>
                      </div>
                    </Field>

                    <Field
                      id="requests"
                      label="Special requests"
                      optional
                      error={errors.requests}
                      hint={`${data.requests.length}/500 · Allergies, occasions, seating preferences`}
                      className="sm:col-span-2"
                    >
                      <textarea
                        id="requests"
                        name="requests"
                        rows={3}
                        maxLength={500}
                        placeholder="Celebrating an anniversary, a table by the window…"
                        value={data.requests}
                        onChange={onChange('requests')}
                        onBlur={onBlur('requests')}
                        aria-invalid={!!errors.requests}
                        aria-describedby={describedBy('requests', true)}
                        className={`${inputClass(!!errors.requests)} resize-none`}
                      />
                    </Field>
                  </fieldset>

                  <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-xs text-xs leading-relaxed text-muted">
                      By booking you agree to our cancellation policy: please let us know 24 hours ahead.
                    </p>
                    <Button type="submit" variant="dark" disabled={submitting} arrow={!submitting} aria-live="polite">
                      {submitting ? (
                        <>
                          <LoaderCircle aria-hidden className="size-4 animate-spin" strokeWidth={1.5} />
                          Sending…
                        </>
                      ) : (
                        'Request Reservation'
                      )}
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
