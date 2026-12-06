import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = { en: {}, ar: {} }
const catalogs = import.meta.glob('./locales/*/*.json', { eager: true, import: 'default' })
for (const [path, catalog] of Object.entries(catalogs)) {
  const [, , language, file] = path.split('/')
  resources[language][file.replace('.json', '')] = catalog
}

export const preferenceKey = 'journalist-ai.language'

export function readPreference() {
  if (typeof window === 'undefined') return 'en'
  try {
    return window.localStorage?.getItem(preferenceKey) === 'ar' ? 'ar' : 'en'
  } catch {
    return 'en'
  }
}

i18n.on('languageChanged', (language) => {
  if (typeof document === 'undefined') return
  document.documentElement.lang = language
  document.documentElement.dir = i18n.dir(language)
  if (language !== readPreference()) {
    try {
      window.localStorage.setItem(preferenceKey, language)
    } catch {
      // Private browsing can disable storage. Switching still works in memory.
    }
  }
})

i18n.use(initReactI18next).init({
  resources,
  lng: readPreference(),
  supportedLngs: ['en', 'ar'],
  fallbackLng: 'en',
  defaultNS: 'common',
  interpolation: { escapeValue: false },
})

export default i18n
