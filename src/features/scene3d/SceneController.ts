import gsap from 'gsap'
import { useAppStore, type CameraViewId } from '@/store/useAppStore'
import { HOME, INTRO, VIEWS, HOTSPOTS, type CamState, type HotspotId } from './views'

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

/**
 * Lógica de cámara y navegación de la escena, sin React ni three:
 * estado orbital, tweens (GSAP), arrastre/zoom y transiciones de modo.
 */
export class SceneController {
  /** Estado actual de la cámara (lo lee CameraRig cada frame). */
  s: CamState = { ...INTRO }
  /** Cámara del último hotspot abierto: de ahí parte la vuelta al escritorio. */
  lastCam: CamState | null = null
  hovered: HotspotId | null = null
  pinHover: HotspotId | null = null
  dragging = false
  /** Parallax suavizado y objetivo, en coordenadas normalizadas. */
  px = 0
  py = 0
  tpx = 0
  tpy = 0
  /** Elementos DOM de los pines, registrados por el HUD. */
  pins = new Map<HotspotId, HTMLElement>()
  private tween: gsap.core.Tween | null = null

  tweenTo(to: CamState, dur: number, done?: () => void) {
    this.tween?.kill()
    this.tween = gsap.to(this.s, {
      ...to,
      duration: dur,
      ease: 'power3.inOut',
      overwrite: true,
      onComplete: () => {
        this.tween = null
        done?.()
      },
    })
  }

  start() {
    const { setMode } = useAppStore.getState()
    setMode('moving')
    this.tweenTo(HOME, 2.6, () => setMode('desk'))
  }

  goView(v: CameraViewId) {
    const st = useAppStore.getState()
    if (st.mode !== 'desk') return
    st.setView(v)
    this.tweenTo(VIEWS[v], 1.1)
  }

  openHotspot(id: HotspotId, enter: (section: string) => void) {
    const st = useAppStore.getState()
    const def = HOTSPOTS.find((h) => h.id === id)
    if (st.mode !== 'desk' || !def) return
    st.setMode('moving')
    this.hovered = null
    this.lastCam = def.cam
    this.tweenTo(def.cam, 1.05, () => enter(def.section))
  }

  returnFromSite() {
    const st = useAppStore.getState()
    if (this.lastCam) Object.assign(this.s, this.lastCam)
    st.setMode('moving')
    this.tweenTo(HOME, 1.1, () => {
      st.setMode('desk')
      st.setView('home')
    })
  }

  drag(dx: number, dy: number) {
    this.s.th = clamp(this.s.th - dx * 0.0055, -1.0, 1.0)
    this.s.ph = clamp(this.s.ph - dy * 0.0045, 0.85, 1.6)
  }

  zoom(deltaY: number) {
    this.s.r = clamp(this.s.r + deltaY * 0.006, 4.5, 14)
  }

  /**
   * Zoom por pellizco. `scale` = distancia actual entre los dedos / distancia anterior:
   * > 1 (dedos separándose) acerca la cámara, < 1 (dedos juntándose) la aleja.
   * Usa el mismo rango que la rueda del mouse (4.5 a 14).
   */
  pinch(scale: number) {
    if (!Number.isFinite(scale) || scale <= 0) return
    this.s.r = clamp(this.s.r / scale, 4.5, 14)
  }

  dispose() {
    this.tween?.kill()
  }
}
