export const LOCALES = ["en", "es", "fr"]
export const DEFAULT_LOCALE = "en"

export function isValidLocale(locale) {
  return LOCALES.includes(locale)
}
