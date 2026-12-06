import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  CalendarDays,
  CircleAlert,
  CircleCheck,
  Clock,
  Info,
  LoaderCircle,
  Mail,
  Minus,
  Plus,
  Users,
} from 'lucide-react'
import { MAX_ONLINE_PARTY, OPENING_HOURS } from '../data/site'
import { emailDeliveryConfigured, openWhatsApp, SendError, type SendErrorCode } from '../lib/contact'
import {
  bookingWindow,
  createReference,
  FIELDS_BY_METHOD,
  formatLongDate,
  sendReservationViaEmail,
  sendReservationViaWhatsApp,
  slotsFor,
  toInputDate,
  validateField,
  validateReservation,
  type ReservationErrors,
  type ReservationField,
  type ReservationMethod,
  type ReservationRequest,
} from '../lib/reservations'
import { useI18n } from '../i18n/useI18n'
import { useMounted } from '../hooks/useMounted'
import { Photo } from './ui/Photo'
import { Reveal } from './ui/Reveal'
import { Button } from './ui/Button'
import { WhatsAppIcon } from './ui/SocialIcons'
import { Field, inputClass } from './reservations/Field'

const EMPTY: ReservationRequest = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  guests: 2,
  requests: '',
}

type Status = 'idle' | 'submitting' | 'error' | 'sent'

interface Confirmation {
  method: ReservationMethod
  reference: string
  request: ReservationRequest
}

export function Reservations() {
  const { t, lang, pick } = useI18n()
  const r = t.reservations

  const [method, setMethod] = useState<ReservationMethod>('whatsapp')
  const [data, setData] = useState<ReservationRequest>(EMPTY)
  const [errors, setErrors] = useState<ReservationErrors>({})
  const [touched, setTouched] = useState<Partial<Record<ReservationField, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [sendError, setSendError] = useState<SendErrorCode | null>(null)
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)

  // Date limits depend on "today", so they are set in the browser, never baked into the HTML.
  const mounted = useMounted()
  const { min, max } = useMemo(() => bookingWindow(), [])
  const slots = slotsFor(data.date)
  const noSlots = data.date !== '' && slots.lunch.length + slots.dinner.length === 0
  const fields = FIELDS_BY_METHOD[method]

  const update = <K extends ReservationField>(field: K, value: ReservationRequest[K]) => {
    const next = { ...data, [field]: value }
    // Clear a time that is no longer offered for the newly chosen date.
    if (field === 'date' && next.time) {
      const s = slotsFor(String(value))
      if (![...s.lunch, ...s.dinner].includes(next.time)) next.time = ''
    }
    setData(next)
    // Re-validate fields already visited or showing an error, so messages update as the guest types.
    setErrors((prev) => {
      const out: ReservationErrors = { ...prev }
      for (const k of fields) {
        if (touched[k] || prev[k]) out[k] = validateField(k, next)
      }
      return out
    })
    if (sendError) {
      setSendError(null)
      setStatus('idle')
    }
  }

  const chooseMethod = (m: ReservationMethod) => {
    setMethod(m)
    setSendError(null)
    setStatus('idle')
    // Drop errors for fields the newly chosen method does not use.
    setErrors((prev) => {
      const out: ReservationErrors = {}
      for (const k of FIELDS_BY_METHOD[m]) if (prev[k]) out[k] = prev[k]
      return out
    })
  }

  const onChange =
    (field: Exclude<ReservationField, 'guests'>) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      update(field, e.target.value)

  const onBlur = (field: ReservationField) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validateField(field, data) }))
  }

  const describedBy = (field: ReservationField, hasHint = false) =>
    errors[field] ? `${field}-error` : hasHint ? `${field}-hint` : undefined
  const errorText = (field: ReservationField) => {
    const key = errors[field]
    return key ? r.errors[key] : undefined
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const found = validateReservation(data, method)
    setErrors(found)
    setTouched(Object.fromEntries(fields.map((f) => [f, true])))
    setSendError(null)
    const firstInvalid = fields.find((f) => found[f])
    if (firstInvalid) {
      setStatus('error')
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    const reference = createReference()
    const request = { ...data }

    if (method === 'whatsapp') {
      // Opened synchronously inside the submit handler so browsers allow it.
      sendReservationViaWhatsApp(request, lang, reference)
      setConfirmation({ method, reference, request })
      setStatus('sent')
      requestAnimationFrame(() => resultRef.current?.focus())
      return
    }

    setStatus('submitting')
    try {
      await sendReservationViaEmail(request, lang, reference)
      setConfirmation({ method, reference, request })
      setStatus('sent')
      requestAnimationFrame(() => resultRef.current?.focus())
    } catch (err) {
      setStatus('error')
      setSendError(err instanceof SendError ? err.code : 'failed')
    }
  }

  const reopenWhatsApp = () => {
    if (confirmation) sendReservationViaWhatsApp(confirmation.request, lang, confirmation.reference)
  }

  const reset = () => {
    setData(EMPTY)
    setErrors({})
    setTouched({})
    setConfirmation(null)
    setStatus('idle')
    setSendError(null)
  }

  const errorCount = fields.filter((f) => errors[f]).length
  const submitting = status === 'submitting'
  const guestWord = (n: number) => (n === 1 ? r.guestOne : r.guestMany)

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
              {r.eyebrow}
            </p>
            <h2 id="reservations-title" className="display mt-6 text-[2.6rem] text-ivory sm:text-6xl lg:text-[4.2rem]">
              {r.titleA} <em className="text-beige">{r.titleB}</em>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-ivory/65">{r.intro}</p>
          </Reveal>

          <Reveal delay={0.1} className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <h3 className="eyebrow">{r.hoursTitle}</h3>
              <dl className="mt-5 space-y-2.5 text-sm">
                {OPENING_HOURS.map((h) => (
                  <div key={h.days.en} className="flex justify-between gap-4 border-b border-ivory/10 pb-2.5">
                    <dt className="text-ivory/60">{pick(h.days)}</dt>
                    <dd className={`whitespace-nowrap ${h.closed ? 'text-ivory/40 italic' : 'text-ivory'}`}>
                      {pick(h.hours)}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-ivory/45">{r.seatings}</p>
            </div>
            <div>
              <h3 className="eyebrow">{r.groupsTitle}</h3>
              <p className="mt-5 text-sm leading-relaxed text-ivory/65">{r.groupsText(MAX_ONLINE_PARTY)}</p>
              <button
                type="button"
                onClick={() => openWhatsApp(r.groupsMessage)}
                className="link-line tap-area mt-5 inline-flex cursor-pointer items-center gap-2.5 pb-1 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-gold"
              >
                <WhatsAppIcon className="size-4" />
                {r.groupsCta}
              </button>
            </div>
          </Reveal>
        </div>

        {/* Form panel */}
        <Reveal delay={0.15} className="lg:col-span-7">
          <div className="relative bg-ivory px-6 py-10 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <span aria-hidden className="pointer-events-none absolute inset-3 border border-gold/25" />

            <AnimatePresence mode="wait" initial={false}>
              {status === 'sent' && confirmation ? (
                <motion.div
                  key="sent"
                  ref={resultRef}
                  tabIndex={-1}
                  role="status"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative py-6 text-center focus:outline-none"
                >
                  {confirmation.method === 'whatsapp' ? (
                    <>
                      <span className="mx-auto flex size-14 items-center justify-center rounded-full border border-olive/40 text-olive">
                        <WhatsAppIcon className="size-6" />
                      </span>
                      <p className="eyebrow mt-6">{r.whatsappSuccess.eyebrow}</p>
                      <h3 className="display mt-4 text-4xl text-charcoal sm:text-5xl">{r.whatsappSuccess.title}</h3>
                      <p className="mx-auto mt-5 max-w-md leading-relaxed text-muted">{r.whatsappSuccess.text}</p>
                    </>
                  ) : (
                    <>
                      <CircleCheck aria-hidden className="mx-auto size-12 text-olive" strokeWidth={1} />
                      <p className="eyebrow mt-6">{r.emailSuccess.eyebrow}</p>
                      <h3 className="display mt-4 text-4xl text-charcoal sm:text-5xl">
                        {r.emailSuccess.title(confirmation.request.name.trim().split(' ')[0])}
                      </h3>
                      <p className="mx-auto mt-5 max-w-md leading-relaxed text-muted">
                        {r.emailSuccess.text}{' '}
                        <strong className="font-medium break-all text-charcoal">{confirmation.request.email.trim()}</strong>.
                      </p>
                    </>
                  )}

                  <dl className="mx-auto mt-10 grid max-w-lg grid-cols-1 border-y border-charcoal/10 text-left sm:grid-cols-3">
                    <div className="flex items-center gap-3 border-b border-charcoal/10 py-4 sm:block sm:border-b-0 sm:border-r sm:px-5 sm:py-5">
                      <dt className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                        <CalendarDays aria-hidden className="size-3.5 text-gold" strokeWidth={1.5} /> {r.summaryDate}
                      </dt>
                      <dd className="font-serif text-lg text-charcoal sm:mt-1">
                        {formatLongDate(confirmation.request.date, lang)}
                      </dd>
                    </div>
                    <div className="flex items-center gap-3 border-b border-charcoal/10 py-4 sm:block sm:border-b-0 sm:border-r sm:px-5 sm:py-5">
                      <dt className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                        <Clock aria-hidden className="size-3.5 text-gold" strokeWidth={1.5} /> {r.summaryTime}
                      </dt>
                      <dd className="font-serif text-lg text-charcoal sm:mt-1">{confirmation.request.time}</dd>
                    </div>
                    <div className="flex items-center gap-3 py-4 sm:block sm:px-5 sm:py-5">
                      <dt className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                        <Users aria-hidden className="size-3.5 text-gold" strokeWidth={1.5} /> {r.summaryGuests}
                      </dt>
                      <dd className="font-serif text-lg text-charcoal sm:mt-1">
                        {confirmation.request.guests} {guestWord(confirmation.request.guests)}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-6 text-sm text-muted">
                    {r.reference}{' '}
                    <span className="font-semibold tracking-wider text-charcoal">{confirmation.reference}</span>
                  </p>

                  {confirmation.method === 'whatsapp' && (
                    <p className="mx-auto mt-5 flex max-w-md items-start justify-center gap-2 text-left text-xs leading-relaxed text-muted">
                      <Info aria-hidden className="mt-0.5 size-3.5 shrink-0 text-gold" strokeWidth={1.5} />
                      {r.whatsappSuccess.note}
                    </p>
                  )}

                  <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    {confirmation.method === 'whatsapp' && (
                      <Button variant="dark" onClick={reopenWhatsApp}>
                        <WhatsAppIcon className="size-4" />
                        {r.whatsappSuccess.reopen}
                      </Button>
                    )}
                    <Button variant="outline-dark" onClick={reset}>
                      {r.another}
                    </Button>
                  </div>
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
                      {r.formTitle}
                    </h3>
                    <p className="text-xs text-muted">
                      <span className="text-gold-deep">*</span> {r.required}
                    </p>
                  </div>

                  {/* Delivery method: the email option appears once email delivery is configured. */}
                  {emailDeliveryConfigured && (
                    <fieldset className="mt-8">
                      <legend className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-charcoal/80">
                        {r.methodLegend}
                      </legend>
                      <div className="mt-3 grid grid-cols-2 gap-3">
                        {(
                          [
                            { id: 'whatsapp', label: r.methodWhatsapp, hint: r.methodWhatsappHint, icon: <WhatsAppIcon className="size-5" /> },
                            { id: 'email', label: r.methodEmail, hint: r.methodEmailHint, icon: <Mail className="size-5" strokeWidth={1.5} /> },
                          ] as const
                        ).map((opt) => {
                          const selected = method === opt.id
                          return (
                            <label
                              key={opt.id}
                              className={`relative flex cursor-pointer items-center gap-3 border px-3.5 py-3.5 transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-gold sm:gap-4 sm:px-5 ${
                                selected
                                  ? 'border-charcoal bg-charcoal text-ivory'
                                  : 'border-charcoal/20 text-charcoal hover:border-charcoal/50'
                              }`}
                            >
                              <input
                                type="radio"
                                name="method"
                                value={opt.id}
                                checked={selected}
                                onChange={() => chooseMethod(opt.id)}
                                disabled={submitting}
                                className="sr-only"
                              />
                              <span className={selected ? 'text-gold' : 'text-olive'}>{opt.icon}</span>
                              <span className="min-w-0">
                                <span className="block text-sm font-medium">{opt.label}</span>
                                <span className={`block text-[0.72rem] leading-snug ${selected ? 'text-ivory/60' : 'text-muted'}`}>
                                  {opt.hint}
                                </span>
                              </span>
                            </label>
                          )
                        })}
                      </div>
                    </fieldset>
                  )}

                  <AnimatePresence>
                    {status === 'error' && (sendError || errorCount > 0) && (
                      <motion.div
                        role="alert"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-6 flex flex-col gap-3 border-l-2 border-error bg-error/8 px-4 py-3 text-[0.82rem] leading-relaxed text-error sm:flex-row sm:items-center sm:justify-between">
                          <p className="flex items-start gap-2.5">
                            <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
                            {sendError
                              ? r.sendErrors[sendError]
                              : errorCount === 1
                                ? r.reviewOne
                                : r.reviewMany(errorCount)}
                          </p>
                          {sendError && method === 'email' && (
                            <button
                              type="button"
                              onClick={() => chooseMethod('whatsapp')}
                              className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start whitespace-nowrap border border-error/40 px-3 py-2 text-[0.68rem] font-medium uppercase tracking-[0.15em] transition-colors hover:bg-error hover:text-ivory sm:self-auto"
                            >
                              <WhatsAppIcon className="size-3.5" />
                              {r.useWhatsapp}
                            </button>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <fieldset disabled={submitting} className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                    <legend className="sr-only">{r.formTitle}</legend>

                    <Field id="name" label={r.name} error={errorText('name')} className="sm:col-span-2">
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder={r.namePlaceholder}
                        value={data.name}
                        onChange={onChange('name')}
                        onBlur={onBlur('name')}
                        aria-invalid={!!errors.name}
                        aria-describedby={describedBy('name')}
                        aria-required="true"
                        className={inputClass(!!errors.name)}
                      />
                    </Field>

                    {method === 'email' && (
                      <>
                        <Field id="email" label={r.email} error={errorText('email')}>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            placeholder={r.emailPlaceholder}
                            value={data.email}
                            onChange={onChange('email')}
                            onBlur={onBlur('email')}
                            aria-invalid={!!errors.email}
                            aria-describedby={describedBy('email')}
                            aria-required="true"
                            className={inputClass(!!errors.email)}
                          />
                        </Field>

                        <Field id="phone" label={r.phone} error={errorText('phone')}>
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            placeholder={r.phonePlaceholder}
                            value={data.phone}
                            onChange={onChange('phone')}
                            onBlur={onBlur('phone')}
                            aria-invalid={!!errors.phone}
                            aria-describedby={describedBy('phone')}
                            aria-required="true"
                            className={inputClass(!!errors.phone)}
                          />
                        </Field>
                      </>
                    )}

                    <Field id="date" label={r.date} error={errorText('date')} hint={r.closedMondays}>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        lang={lang}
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
                      label={r.time}
                      error={errorText('time')}
                      hint={noSlots ? r.noSlots : data.date ? undefined : r.chooseDateFirst}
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
                          <option value="">{r.selectTime}</option>
                          {slots.lunch.length > 0 && (
                            <optgroup label={r.lunch}>
                              {slots.lunch.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </optgroup>
                          )}
                          {slots.dinner.length > 0 && (
                            <optgroup label={r.dinner}>
                              {slots.dinner.map((s) => (
                                <option key={s} value={s}>
                                  {s}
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
                      label={r.guests}
                      error={errorText('guests')}
                      hint={r.upTo(MAX_ONLINE_PARTY)}
                      className="sm:col-span-2"
                    >
                      <div className="mt-2 flex items-center justify-between border-b border-charcoal/25 py-1.5">
                        <button
                          type="button"
                          onClick={() => update('guests', Math.max(1, data.guests - 1))}
                          disabled={data.guests <= 1}
                          aria-label={r.decrease}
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
                            {guestWord(data.guests)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => update('guests', Math.min(MAX_ONLINE_PARTY, data.guests + 1))}
                          disabled={data.guests >= MAX_ONLINE_PARTY}
                          aria-label={r.increase}
                          className="flex size-11 cursor-pointer items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <Plus className="size-4" strokeWidth={1.25} />
                        </button>
                      </div>
                    </Field>

                    <Field
                      id="requests"
                      label={r.requests}
                      optionalLabel={r.optional}
                      error={errorText('requests')}
                      hint={r.requestsHint(data.requests.length)}
                      className="sm:col-span-2"
                    >
                      <textarea
                        id="requests"
                        name="requests"
                        rows={3}
                        maxLength={500}
                        placeholder={r.requestsPlaceholder}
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
                    <p className="max-w-xs text-xs leading-relaxed text-muted">{r.policy}</p>
                    <Button
                      type="submit"
                      variant="dark"
                      disabled={submitting}
                      arrow={!submitting}
                      aria-live="polite"
                      className="w-full whitespace-nowrap sm:w-auto"
                    >
                      {submitting ? (
                        <>
                          <LoaderCircle aria-hidden className="size-4 animate-spin" strokeWidth={1.5} />
                          {r.sending}
                        </>
                      ) : method === 'whatsapp' ? (
                        <>
                          <WhatsAppIcon className="size-4" />
                          {r.submitWhatsapp}
                        </>
                      ) : (
                        r.submitEmail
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
