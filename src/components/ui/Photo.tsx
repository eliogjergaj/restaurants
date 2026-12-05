import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react'
import { photoSrcSet, photoUrl, type PhotoKey } from '../../lib/images'

interface PhotoProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  photo: PhotoKey
  alt: string
  /** Width used for the fallback `src`. */
  width?: number
  sizes?: string
  priority?: boolean
}

/**
 * Responsive, lazy-loaded photograph with a soft placeholder tone while loading
 * and a graceful fallback if the CDN ever fails.
 */
export function Photo({ photo, alt, width = 1080, sizes = '100vw', priority, className = '', ...rest }: PhotoProps) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const ref = useRef<HTMLImageElement>(null)

  // With prerendered HTML the image may finish before React attaches onLoad/onError.
  useEffect(() => {
    const img = ref.current
    if (img?.complete) {
      if (img.naturalWidth > 0) setLoaded(true)
      else if (img.currentSrc) setFailed(true)
    }
  }, [photo])

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-linear-to-br from-beige/60 to-ivory-deep ${className}`}
      >
        <span className="font-serif text-2xl italic text-charcoal/40">La Tavola</span>
      </div>
    )
  }

  return (
    <img
      ref={ref}
      src={photoUrl(photo, width)}
      srcSet={photoSrcSet(photo)}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`bg-beige/30 transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      {...rest}
    />
  )
}
