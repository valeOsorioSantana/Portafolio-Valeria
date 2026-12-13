import type { SectionId } from '@/config/sections'
import type { CameraViewId } from '@/store/useAppStore'

/** Estado de cámara orbital: azimut, polar, radio y objetivo. */
export interface CamState {
  th: number
  ph: number
  r: number
  x: number
  y: number
  z: number
}

export const HOME: CamState = { th: 0, ph: 1.3, r: 10.6, x: 0, y: 0.6, z: 0 }
/** Posición inicial del loader (se acerca hasta HOME al pulsar START). */
export const INTRO: CamState = { th: 0.9, ph: 0.85, r: 17, x: 0, y: 1, z: 0 }

export const VIEWS: Record<CameraViewId, CamState> = {
  home: HOME,
  monitor: { th: 0, ph: 1.48, r: 4.3, x: 0, y: 1.55, z: -0.5 },
  shelf: { th: 0.1, ph: 1.42, r: 5, x: -1, y: 3.6, z: -1.8 },
  desk: { th: 0, ph: 0.98, r: 6.2, x: 0, y: 0, z: 0.4 },
  cats: { th: -0.2, ph: 1.38, r: 9, x: 3.3, y: 0.3, z: 0.9 },
}
export const VIEW_IDS: readonly CameraViewId[] = ['home', 'monitor', 'shelf', 'desk', 'cats']

export type HotspotId = 'monitor' | 'about' | 'tower' | 'books' | 'notebook' | 'phone'

export interface HotspotDef {
  id: HotspotId
  n: number
  section: SectionId
  anchor: [number, number, number]
  cam: CamState
  /** escala al hacer hover */
  sc: number
}

/** Objeto 3D → sección web (BOCETO.md §3). */
export const HOTSPOTS: readonly HotspotDef[] = [
  {
    id: 'monitor',
    n: 1,
    section: 'inicio',
    anchor: [0, 2.95, -0.7],
    cam: { th: 0, ph: 1.5, r: 2.75, x: 0, y: 1.65, z: -0.7 },
    sc: 1.015,
  },
  {
    id: 'about',
    n: 2,
    section: 'sobre-mi',
    anchor: [4.5, 3.55, -3.1],
    cam: { th: -0.3, ph: 1.45, r: 5.6, x: 4.5, y: 2.1, z: -3.2 },
    sc: 1.05,
  },
  {
    id: 'tower',
    n: 3,
    section: 'proyectos',
    anchor: [2.7, 3.4, -0.7],
    cam: { th: -0.35, ph: 1.35, r: 4.2, x: 2.7, y: 1, z: -0.7 },
    sc: 1.04,
  },
  {
    id: 'books',
    n: 4,
    section: 'habilidades',
    anchor: [-1.8, 4.4, -2.15],
    cam: { th: 0.1, ph: 1.45, r: 4.4, x: -1.2, y: 3.9, z: -2.1 },
    sc: 1.04,
  },
  {
    id: 'notebook',
    n: 5,
    section: 'experiencia',
    anchor: [-2.25, 0.55, 1.0],
    cam: { th: 0.1, ph: 1.1, r: 3.4, x: -2.25, y: 0, z: 1 },
    sc: 1.06,
  },
  {
    id: 'phone',
    n: 6,
    section: 'contacto',
    anchor: [2.5, 0.6, 1.05],
    cam: { th: -0.1, ph: 1.1, r: 3.2, x: 2.5, y: 0, z: 1.05 },
    sc: 1.08,
  },
]
