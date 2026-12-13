import { useCallback, useEffect, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { SceneController } from '@/features/scene3d/SceneController'
import { SceneCanvas } from '@/features/scene3d/SceneCanvas'
import { Hud } from '@/features/scene3d/hud/Hud'
import { Loader } from '@/features/scene3d/Loader'
import { useAppStore } from '@/store/useAppStore'

/** Escritorio 3D: compone canvas, HUD y loader. Permanece montado bajo el sitio. */
export default function DeskPage() {
  const controller = useMemo(() => new SceneController(), [])
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const onEnter = useCallback((section: string) => navigate(`/portafolio#${section}`), [navigate])

  useEffect(() => () => controller.dispose(), [controller])

  // volver del sitio: la cámara parte del hotspot y regresa a la vista general
  useEffect(() => {
    if (pathname !== '/') return
    const st = useAppStore.getState()
    if (st.mode !== 'site') return
    if (controller.lastCam) controller.returnFromSite()
    else st.setMode('loading')
  }, [pathname, controller])

  return (
    <>
      <SceneCanvas controller={controller} onEnter={onEnter} />
      <Hud controller={controller} onOpen={(id) => controller.openHotspot(id, onEnter)} />
      <Loader onStart={() => controller.start()} />
    </>
  )
}
