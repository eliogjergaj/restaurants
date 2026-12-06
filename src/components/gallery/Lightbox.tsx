import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, LoaderCircle, X } from 'lucide-react'
import type { GalleryImage } from '../../data/content'
import { photoUrl } from '../../lib/images'
import { useDialog } from '../../hooks/useDialog'
import { useMounted } from '../../hooks/useMounted'
import { useI18n } from '../../i18n/useI18n'

interface LightboxProps {
  images: GalleryImage[]
  index: number | null
  onClose: () => void
  onNavigate: (index: number) => void
}

const SWIPE_THRESHOLD = 60

export function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const open = index !== null
  const panelRef = useRef<HTMLDivElement>(null)
  const [direction, setDirection] = useState(0)
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null)
  useDialog(panelRef, open, onClose)
  const { t, pick } = useI18n()
  const g = t.gallery

  const count = images.length
  const current = index !== null ? images[index] : null
  const width = typeof window !== 'undefined' && window.innerWidth > 1400 ? 2000 : 1400
  const src = current ? photoUrl(current.photo, width, 80) : ''
  const loading = open && loadedSrc !== src

  const go = (delta: number) => {
    if (index === null) return
    setDirection(delta)
    onNavigate((index + delta + count) % count)
  }

  // Arrow-key navigation.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  // Preload neighbouring images for instant navigation.
  useEffect(() => {
    if (index === null) return
    ;[index + 1, index - 1].forEach((i) => {
      const img = new Image()
      img.src = photoUrl(images[(i + count) % count].photo, width, 80)
    })
  }, [index, images, count, width])

  const mounted = useMounted()
  if (!mounted) return null

  return createPortal(
    <AnimatePresence>
      {open && current && (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={g.dialog}
          className="fixed inset-0 z-[80] flex flex-col bg-[#0e0e0e]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Top bar */}
          <div className="relative z-10 flex items-center justify-between px-4 py-3 sm:px-8 sm:py-5">
            <p className="font-serif text-lg tabular-nums text-ivory/70" aria-live="polite">
              <span className="text-ivory">{String(index! + 1).padStart(2, '0')}</span>
              <span className="mx-2 text-gold">/</span>
              {String(count).padStart(2, '0')}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label={g.close}
              data-autofocus
              className="flex size-12 items-center justify-center text-ivory/80 transition-colors hover:text-gold"
            >
              <X className="size-6" strokeWidth={1.25} />
            </button>
          </div>

          {/* Stage */}
          <div
            className="relative flex flex-1 items-center justify-center overflow-hidden px-4 sm:px-24"
            onMouseDown={(e) => e.target === e.currentTarget && onClose()}
          >
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.img
                key={src}
                src={src}
                alt={pick(current.alt)}
                custom={direction}
                onLoad={() => setLoadedSrc(src)}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 60 }),
                  center: { opacity: 1, x: 0 },
                  exit: (d: number) => ({ opacity: 0, x: d * -60 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.35}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -SWIPE_THRESHOLD) go(1)
                  else if (info.offset.x > SWIPE_THRESHOLD) go(-1)
                }}
                draggable={false}
                className="max-h-[calc(100svh-11rem)] max-w-full cursor-grab object-contain shadow-2xl active:cursor-grabbing"
              />
            </AnimatePresence>

            {loading && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center" role="status">
                <LoaderCircle className="size-8 animate-spin text-gold" strokeWidth={1.25} />
                <span className="sr-only">{g.loading}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={g.prev}
              className="absolute left-2 top-1/2 hidden size-14 -translate-y-1/2 items-center justify-center border border-ivory/20 text-ivory/80 transition-colors hover:border-gold hover:text-gold sm:left-6 sm:flex"
            >
              <ChevronLeft className="size-6" strokeWidth={1} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={g.next}
              className="absolute right-2 top-1/2 hidden size-14 -translate-y-1/2 items-center justify-center border border-ivory/20 text-ivory/80 transition-colors hover:border-gold hover:text-gold sm:right-6 sm:flex"
            >
              <ChevronRight className="size-6" strokeWidth={1} />
            </button>
          </div>

          {/* Caption + mobile controls */}
          <div className="flex items-center justify-between gap-4 px-4 pb-5 pt-4 sm:justify-center sm:px-8 sm:pb-8">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={g.prev}
              className="flex size-12 items-center justify-center border border-ivory/20 text-ivory/80 sm:hidden"
            >
              <ChevronLeft className="size-5" strokeWidth={1} />
            </button>
            <p className="text-center font-serif text-xl italic text-ivory/90">{pick(current.caption)}</p>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={g.next}
              className="flex size-12 items-center justify-center border border-ivory/20 text-ivory/80 sm:hidden"
            >
              <ChevronRight className="size-5" strokeWidth={1} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
