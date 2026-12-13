import { useAppStore, ZOOM_MAX, ZOOM_MIN } from './useAppStore'

describe('useAppStore', () => {
  beforeEach(() => useAppStore.setState(useAppStore.getInitialState()))

  it('empieza en loading y vista home', () => {
    expect(useAppStore.getState().mode).toBe('loading')
    expect(useAppStore.getState().view).toBe('home')
  })
  it('cambia de modo', () => {
    useAppStore.getState().setMode('desk')
    expect(useAppStore.getState().mode).toBe('desk')
  })
  it('limita el zoom de accesibilidad', () => {
    useAppStore.getState().setZoom(9)
    expect(useAppStore.getState().a11y.zoom).toBe(ZOOM_MAX)
    useAppStore.getState().setZoom(0)
    expect(useAppStore.getState().a11y.zoom).toBe(ZOOM_MIN)
  })
  it('alterna contraste y animaciones', () => {
    useAppStore.getState().toggleContrast()
    useAppStore.getState().toggleReducedMotion()
    expect(useAppStore.getState().a11y.contrast).toBe(true)
    expect(useAppStore.getState().a11y.reducedMotion).toBe(true)
  })
})
