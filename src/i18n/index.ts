import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import common from '@/locales/es/common.json'
import scene from '@/locales/es/scene.json'
import hero from '@/locales/es/hero.json'
import about from '@/locales/es/about.json'
import projects from '@/locales/es/projects.json'
import stack from '@/locales/es/stack.json'
import softSkills from '@/locales/es/softSkills.json'
import experience from '@/locales/es/experience.json'
import faq from '@/locales/es/faq.json'
import contact from '@/locales/es/contact.json'

/**
 * Para añadir inglés: crear src/locales/en/*.json, registrarlo en `resources`
 * y activar `siteConfig.flags.showLanguageSwitcher`.
 */
export const resources = {
  es: {
    common,
    scene,
    hero,
    about,
    projects,
    stack,
    softSkills,
    experience,
    faq,
    contact,
  },
} as const

void i18n.use(initReactI18next).init({
  resources,
  lng: 'es',
  fallbackLng: 'es',
  defaultNS: 'common',
  interpolation: { escapeValue: false },
  returnObjects: true,
})

export default i18n
