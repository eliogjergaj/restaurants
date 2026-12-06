import type { DietaryLabel, Dish } from '../../data/menu'
import { useI18n } from '../../i18n/useI18n'

const LABEL_STYLE: Record<DietaryLabel, { abbr: string; cls: string }> = {
  Vegetarian: { abbr: 'V', cls: 'border-olive/60 text-[#9aa384]' },
  Vegan: { abbr: 'VG', cls: 'border-olive/60 text-[#9aa384]' },
  'Gluten-Free': { abbr: 'GF', cls: 'border-beige/40 text-beige' },
  Signature: { abbr: '★', cls: 'border-gold/60 text-gold' },
}

export function formatPrice(price: number) {
  return `€${price}`
}

export function DietaryBadge({ label, tone = 'dark' }: { label: DietaryLabel; tone?: 'dark' | 'light' }) {
  const { t } = useI18n()
  const s = LABEL_STYLE[label]
  const title = t.menu.dietary[label]
  const lightCls = label === 'Signature' ? 'border-gold/70 text-gold-deep' : 'border-olive/50 text-olive'
  return (
    <span
      title={title}
      className={`inline-flex h-5 min-w-5 items-center justify-center border px-1 text-[0.62rem] font-semibold tracking-wider ${
        tone === 'dark' ? s.cls : lightCls
      }`}
    >
      <span aria-hidden>{s.abbr}</span>
      <span className="sr-only">{title}</span>
    </span>
  )
}

interface DishRowProps {
  dish: Dish
  tone?: 'dark' | 'light'
}

/** A single menu line: name ····· price, with description and dietary marks. */
export function DishRow({ dish, tone = 'dark' }: DishRowProps) {
  const { t, pick } = useI18n()
  const dark = tone === 'dark'
  return (
    <article className="group">
      <div className="flex items-baseline gap-3">
        <h4
          className={`font-serif text-[1.35rem] leading-tight transition-colors duration-300 sm:text-[1.5rem] ${
            dark ? 'text-ivory group-hover:text-gold-light' : 'text-charcoal'
          }`}
        >
          {dish.name}
        </h4>
        <span
          aria-hidden
          className={`mb-1.5 min-w-6 flex-1 border-b border-dotted ${dark ? 'border-ivory/25' : 'border-charcoal/25'}`}
        />
        <p className={`font-serif text-xl tabular-nums ${dark ? 'text-gold' : 'text-gold-deep'}`}>
          <span className="sr-only">{t.menu.pricePrefix}</span>
          {formatPrice(dish.price)}
        </p>
      </div>
      <p className={`mt-2 max-w-[34rem] text-sm leading-relaxed ${dark ? 'text-ivory/55' : 'text-muted'}`}>
        {pick(dish.description)}
      </p>
      {dish.labels && dish.labels.length > 0 && (
        <div className="mt-3 flex gap-1.5">
          {dish.labels.map((l) => (
            <DietaryBadge key={l} label={l} tone={tone} />
          ))}
        </div>
      )}
    </article>
  )
}

export function DietaryLegend({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const { t } = useI18n()
  const items: DietaryLabel[] = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Signature']
  return (
    <ul
      aria-label={t.menu.legendLabel}
      className={`flex flex-wrap gap-x-6 gap-y-3 text-[0.68rem] uppercase tracking-[0.18em] ${
        tone === 'dark' ? 'text-ivory/50' : 'text-muted'
      }`}
    >
      {items.map((l) => (
        <li key={l} className="flex items-center gap-2">
          <DietaryBadge label={l} tone={tone} />
          <span aria-hidden>{t.menu.dietary[l]}</span>
        </li>
      ))}
    </ul>
  )
}
