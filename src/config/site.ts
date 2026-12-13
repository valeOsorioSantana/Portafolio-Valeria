/** Fuente única de datos de marca y contacto. */
export const siteConfig = {
  name: 'Valeria Andrea Osorio Santana',
  shortName: 'Valeria Osorio',
  email: 'valeosoriosantana0@gmail.com',
  github: { label: 'github.com/valeOsorioSantana', url: 'https://github.com/valeOsorioSantana' },
  /** LinkedIn: las secciones lo muestran solo si existe. */
  linkedin: {
    label: 'linkedin.com/in/valeria-andrea-osorio-santana',
    url: 'https://www.linkedin.com/in/valeria-andrea-osorio-santana-512793367',
  },
  /** `label` es lo que se ve; `tel` es el número en formato internacional (Colombia, +57). */
  phone: { label: '312 656 8098', tel: '+573126568098' },
  cvUrl: '/cv/Valeria_Osorio_CV.pdf',
  photoUrl: '/images/valeria.png',
  flags: {
    /** Idioma: activar cuando exista locales/en. */
    showLanguageSwitcher: false,
  },
} as const
