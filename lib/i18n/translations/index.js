import { hero } from "./hero"
import { features } from "./features"
import { contact } from "./contact"

export const translations = {
  hero,
  features,
  contact,
  general: {
    en: { hero: hero.en },
    es: { hero: hero.es },
    fr: { hero: hero.fr },
  },
}

export function getTranslation(namespace, locale) {
  return translations[namespace]?.[locale] || translations[namespace]?.["en"]
}
