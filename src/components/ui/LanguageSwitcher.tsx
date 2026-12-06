import { LANGS, LANG_NAMES } from '../../i18n/lang'
import { useI18n } from '../../i18n/useI18n'
import { Link } from '../../router'

interface LanguageSwitcherProps {
  className?: string
  /** Larger variant for the mobile menu. */
  size?: 'sm' | 'lg'
}

/** SQ / EN switcher: links to the same page in the other language (with hreflang for crawlers). */
export function LanguageSwitcher({ className = '', size = 'sm' }: LanguageSwitcherProps) {
  const { lang, t, switchTo } = useI18n()
  const text = size === 'lg' ? 'text-sm tracking-[0.2em]' : 'text-[0.68rem] tracking-[0.22em]'

  return (
    <div role="group" aria-label={t.nav.language} className={`flex items-center ${text} ${className}`}>
      {LANGS.map((l, i) => {
        const active = l === lang
        return (
          <span key={l} className="flex items-center">
            {i > 0 && (
              <span aria-hidden className="mx-1.5 text-ivory/30">
                /
              </span>
            )}
            <Link
              to={switchTo(l)}
              hrefLang={l}
              lang={l}
              aria-label={`${LANG_NAMES[l].short}, ${LANG_NAMES[l].long}`}
              aria-current={active ? 'true' : undefined}
              className={`flex min-h-11 min-w-10 items-center justify-center font-medium transition-colors duration-300 ${
                active ? 'text-gold' : 'text-ivory/60 hover:text-ivory'
              }`}
            >
              {LANG_NAMES[l].short}
            </Link>
          </span>
        )
      })}
    </div>
  )
}
