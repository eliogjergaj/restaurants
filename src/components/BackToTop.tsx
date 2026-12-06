import { AnimatePresence, motion } from 'motion/react'
import { ArrowUp } from 'lucide-react'
import { useScrolledPast } from '../hooks/useScrolledPast'
import { useI18n } from '../i18n/useI18n'

export function BackToTop() {
  const visible = useScrolledPast(900)
  const { t } = useI18n()

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={t.backToTop}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-5 right-5 z-40 flex size-12 cursor-pointer items-center justify-center border border-gold/50 bg-charcoal/90 text-gold shadow-lg backdrop-blur transition-colors hover:bg-gold hover:text-charcoal sm:bottom-8 sm:right-8 sm:size-14"
        >
          <ArrowUp className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5" strokeWidth={1.5} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
