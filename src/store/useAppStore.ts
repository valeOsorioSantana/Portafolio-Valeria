import { create } from 'zustand'

export type AppMode = 'loading' | 'desk' | 'moving' | 'site'
export type CameraViewId = 'home' | 'monitor' | 'shelf' | 'desk' | 'cats'

interface A11y {
  zoom: number
  contrast: boolean
  reducedMotion: boolean
}

interface AppState {
  mode: AppMode
  view: CameraViewId
  a11y: A11y
  setMode: (m: AppMode) => void
  setView: (v: CameraViewId) => void
  setZoom: (z: number) => void
  toggleContrast: () => void
  toggleReducedMotion: () => void
}

export const ZOOM_MIN = 0.85
export const ZOOM_MAX = 1.4

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

export const useAppStore = create<AppState>((set) => ({
  mode: 'loading',
  view: 'home',
  a11y: { zoom: 1, contrast: false, reducedMotion: false },
  setMode: (mode) => set({ mode }),
  setView: (view) => set({ view }),
  setZoom: (z) => set((s) => ({ a11y: { ...s.a11y, zoom: clamp(z, ZOOM_MIN, ZOOM_MAX) } })),
  toggleContrast: () => set((s) => ({ a11y: { ...s.a11y, contrast: !s.a11y.contrast } })),
  toggleReducedMotion: () =>
    set((s) => ({ a11y: { ...s.a11y, reducedMotion: !s.a11y.reducedMotion } })),
}))
