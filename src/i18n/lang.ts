/** Supported languages. Albanian is the primary language and lives at the site root. */
export type Lang = 'sq' | 'en'

export const LANGS: Lang[] = ['sq', 'en']
export const DEFAULT_LANG: Lang = 'sq'

/** A value translated into every supported language. */
export type L<T = string> = Record<Lang, T>

/** BCP 47 locales used for date formatting and the <html lang> attribute. */
export const LOCALE: Record<Lang, string> = { sq: 'sq-AL', en: 'en-GB' }

/** Open Graph locales. */
export const OG_LOCALE: Record<Lang, string> = { sq: 'sq_AL', en: 'en_GB' }

export const LANG_NAMES: Record<Lang, { short: string; long: string }> = {
  sq: { short: 'SQ', long: 'Shqip' },
  en: { short: 'EN', long: 'English' },
}
