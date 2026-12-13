export type SectionId =
  | 'inicio'
  | 'sobre-mi'
  | 'proyectos'
  | 'habilidades'
  | 'soft-skills'
  | 'experiencia'
  | 'faq'
  | 'contacto'

export interface SectionDef {
  id: SectionId
  /** clave i18n del enlace de navegación (namespace common) */
  navKey: string
}

/** Fuente única: navegación, scroll-spy y hotspots 3D salen de aquí. */
export const SECTIONS: readonly SectionDef[] = [
  { id: 'inicio', navKey: 'nav.inicio' },
  { id: 'sobre-mi', navKey: 'nav.sobre-mi' },
  { id: 'proyectos', navKey: 'nav.proyectos' },
  { id: 'habilidades', navKey: 'nav.habilidades' },
  { id: 'soft-skills', navKey: 'nav.soft-skills' },
  { id: 'experiencia', navKey: 'nav.experiencia' },
  { id: 'faq', navKey: 'nav.faq' },
  { id: 'contacto', navKey: 'nav.contacto' },
] as const

/** Enlaces que permanecen visibles en móvil. */
export const MOBILE_KEEP: readonly SectionId[] = ['inicio', 'proyectos', 'contacto']
