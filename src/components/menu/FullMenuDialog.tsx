import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { MENU } from '../../data/menu'
import { useDialog } from '../../hooks/useDialog'
import { useMounted } from '../../hooks/useMounted'
import { DietaryLegend, DishRow } from './DishRow'
import { Button } from '../ui/Button'

interface FullMenuDialogProps {
  open: boolean
  onClose: () => void
  onReserve: () => void
}

/** The complete à la carte menu, presented like a printed menu card. */
export function FullMenuDialog({ open, onClose, onReserve }: FullMenuDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  useDialog(panelRef, open, onClose)

  const mounted = useMounted()
  if (!mounted) return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-stretch justify-center bg-charcoal/80 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="full-menu-title"
            className="relative flex h-full w-full max-w-5xl flex-col bg-ivory shadow-2xl sm:h-[min(92vh,1100px)]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-charcoal/10 px-6 py-4 sm:px-10">
              <p className="eyebrow">La Tavola · À la carte</p>
              <button
                type="button"
                onClick={onClose}
                data-autofocus
                aria-label="Close full menu"
                className="-mr-3 flex size-11 items-center justify-center text-charcoal transition-colors hover:text-gold"
              >
                <X className="size-5" strokeWidth={1.25} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-12 sm:px-14 sm:py-16">
              <header className="text-center">
                <h2 id="full-menu-title" className="display text-5xl text-charcoal sm:text-6xl">
                  Il Menù
                </h2>
                <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
                  Our menu follows the seasons and may change daily. Please tell your server about any allergies or
                  dietary requirements.
                </p>
                <div className="mt-8 flex justify-center">
                  <DietaryLegend tone="light" />
                </div>
              </header>

              <div className="mt-14 space-y-16">
                {MENU.map((cat) => (
                  <section key={cat.id} aria-labelledby={`full-${cat.id}`}>
                    <div className="flex items-center gap-5">
                      <h3 id={`full-${cat.id}`} className="font-serif text-3xl text-charcoal">
                        {cat.label}
                      </h3>
                      <span aria-hidden className="h-px flex-1 bg-gold/40" />
                      <span className="font-serif text-lg italic text-gold">{cat.italian}</span>
                    </div>
                    <div className="mt-8 grid gap-x-14 gap-y-9 md:grid-cols-2">
                      {cat.dishes.map((dish) => (
                        <DishRow key={dish.name} dish={dish} tone="light" />
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <footer className="mt-16 border-t border-charcoal/10 pt-10 text-center">
                <p className="text-xs leading-relaxed text-muted">
                  Prices in EUR, service and VAT included. Coperto €3 per person. Sample menu for demonstration.
                </p>
                <Button variant="dark" arrow className="mt-8" onClick={onReserve}>
                  Reserve a Table
                </Button>
              </footer>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
