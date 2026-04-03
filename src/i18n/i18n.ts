import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import fr from '../locales/fr.json'
import it from '../locales/it.json'
import en from '../locales/en.json'
import es from '../locales/es.json'
import nl from '../locales/nl.json'

i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: fr },
    it: { translation: it },
    en: { translation: en },
    es: { translation: es },
    nl: { translation: nl },
  },
  lng: 'fr',
  fallbackLng: 'fr',
  interpolation: { escapeValue: false },
})

export default i18n