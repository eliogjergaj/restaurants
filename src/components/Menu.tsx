import { useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { MENU } from '../data/menu'
import type { PhotoKey } from '../lib/images'
import { useRouter } from '../router'
import { useI18n } from '../i18n/useI18n'
import type { L } from '../i18n/lang'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'
import { Photo } from './ui/Photo'
import { Button } from './ui/Button'
import { DietaryLegend, DishRow } from './menu/DishRow'
import { FullMenuDialog } from './menu/FullMenuDialog'

const CATEGORY_PHOTOS: Record<string, { photo: PhotoKey; alt: L }> = {
  antipasti: {
    photo: 'bruschetta',
    alt: {
      sq: 'Bruschetta me domate, ullinj dhe erëza mbi një dërrasë druri',
      en: 'Bruschetta topped with tomatoes, olives and herbs on a wooden board',
    },
  },
  pasta: {
    photo: 'carbonara',
    alt: {
      sq: 'Pjatë me spageti me vaj ulliri dhe erëza pranë përbërësve të freskët',
      en: 'Bowl of spaghetti with olive oil and herbs beside fresh ingredients',
    },
  },
  secondi: {
    photo: 'steak',
    alt: {
      sq: 'Biftek i pjekur në skarë, i prerë në feta mbi një dërrasë druri',
      en: 'Sliced, perfectly pink grilled steak on a wooden board',
    },
  },
  pizza: {
    photo: 'pizzaRustic',
    alt: {
      sq: 'Pica e pjekur në furrë me dru mbi një tavolinë rustike',
      en: 'Wood-fired pizza with blistered crust on a rustic table',
    },
  },
  dolci: {
    photo: 'pannaCotta',
    alt: { sq: 'Panna cotta me luleshtrydhe të freskëta', en: 'Panna cotta desserts topped with fresh strawberries' },
  },
  bevande: {
    photo: 'spritz',
    alt: {
      sq: 'Koktej spritz duke u derdhur në gotë vere me feta portokalli',
      en: 'Spritz cocktail being poured into a wine glass with orange slices',
    },
  },
}

export function Menu() {
  const [activeId, setActiveId] = useState(MENU[0].id)
  const [fullOpen, setFullOpen] = useState(false)
  const { navigate } = useRouter()
  const { t, pick, to } = useI18n()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const active = MENU.find((c) => c.id === activeId) ?? MENU[0]

  // WAI-ARIA tabs: arrow keys, Home and End move between categories.
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = MENU.length - 1
    let next: number | null = null
    if (e.key === 'ArrowRight') next = index === last ? 0 : index + 1
    if (e.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = last
    if (next === null) return
    e.preventDefault()
    setActiveId(MENU[next].id)
    const tab = tabRefs.current[next]
    tab?.focus()
    tab?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }

  return (
    <section id="menu" aria-labelledby="menu-title" className="grain section-y relative overflow-hidden bg-charcoal">
      <div className="container-x relative">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="menu-title"
            eyebrow={t.menu.eyebrow}
            tone="light"
            title={
              <>
                {t.menu.titleA} <em className="text-beige">{t.menu.titleB}</em>
              </>
            }
            intro={t.menu.intro}
          />
          <Reveal delay={0.2}>
            <DietaryLegend />
          </Reveal>
        </div>

        {/* Category tabs */}
        <Reveal delay={0.1} className="mt-16 lg:mt-20">
          <div
            role="tablist"
            aria-label={t.menu.tabsLabel}
            className="no-scrollbar -mx-6 flex snap-x scroll-px-6 overflow-x-auto border-b border-ivory/10 px-6 sm:mx-0 sm:scroll-px-0 sm:px-0"
          >
            {MENU.map((cat, i) => {
              const selected = cat.id === activeId
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    tabRefs.current[i] = el
                  }}
                  role="tab"
                  type="button"
                  id={`tab-${cat.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${cat.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(cat.id)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  className={`group relative shrink-0 snap-start cursor-pointer px-4 pb-5 pt-2 text-left transition-colors duration-300 first:pl-0 sm:px-6 lg:flex-1 lg:px-0 ${
                    selected ? 'text-ivory' : 'text-ivory/45 hover:text-ivory/80'
                  }`}
                >
                  <span className="block text-[0.6rem] tracking-[0.25em] text-gold/80">0{i + 1}</span>
                  <span className="relative mt-1 block w-fit whitespace-nowrap font-serif text-[1.45rem] sm:text-[1.7rem]">
                    {pick(cat.label)}
                    {selected && (
                      <motion.span
                        layoutId="menu-tab-underline"
                        aria-hidden
                        className="absolute inset-x-0 -bottom-5 h-0.5 bg-gold"
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Active category */}
        <div className="mt-14 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="relative hidden lg:col-span-4 lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Photo
                    photo={CATEGORY_PHOTOS[active.id].photo}
                    alt={pick(CATEGORY_PHOTOS[active.id].alt)}
                    sizes="30vw"
                    width={800}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-charcoal/70 via-transparent to-transparent" />
              <p className="absolute bottom-6 left-6 font-serif text-2xl italic text-ivory">{active.italian}</p>
            </div>
          </div>

          <div className="lg:col-span-8">
            {/* Every category is in the HTML (inactive ones hidden), so all dishes are indexable. */}
            {MENU.map((cat) => {
              const selected = cat.id === activeId
              return (
                <div
                  key={cat.id}
                  role="tabpanel"
                  id={`panel-${cat.id}`}
                  aria-labelledby={`tab-${cat.id}`}
                  hidden={!selected}
                  tabIndex={0}
                  className="focus-visible:outline-offset-8"
                >
                  <motion.div
                    key={selected ? 'shown' : 'hidden'}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="relative mb-10 aspect-[16/10] overflow-hidden sm:aspect-[2/1] lg:hidden">
                      <Photo
                        photo={CATEGORY_PHOTOS[cat.id].photo}
                        alt={pick(CATEGORY_PHOTOS[cat.id].alt)}
                        sizes="100vw"
                        className="h-full w-full object-cover"
                      />
                      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-charcoal/70 to-transparent" />
                      <p className="absolute bottom-4 left-5 font-serif text-xl italic text-ivory">{cat.italian}</p>
                    </div>
                    <h3 className="sr-only">{pick(cat.label)}</h3>
                    <p className="font-serif text-xl italic text-beige/80">{pick(cat.intro)}</p>
                    <div className="mt-10 grid gap-x-14 gap-y-11 md:grid-cols-2">
                      {cat.dishes.map((dish) => (
                        <DishRow key={dish.name} dish={dish} />
                      ))}
                    </div>
                  </motion.div>
                </div>
              )
            })}

            <div className="mt-16 flex flex-col gap-6 border-t border-ivory/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-xs leading-relaxed text-ivory/45">
                {t.menu.footnote}
              </p>
              <Button variant="outline-light" arrow onClick={() => setFullOpen(true)} aria-haspopup="dialog">
                {t.menu.viewFull}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <FullMenuDialog
        open={fullOpen}
        onClose={() => setFullOpen(false)}
        onReserve={() => {
          setFullOpen(false)
          window.setTimeout(() => navigate(to('reservations')), 80)
        }}
      />
    </section>
  )
}
