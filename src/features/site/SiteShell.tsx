import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { SECTIONS, type SectionId } from '@/config/sections'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { useAppStore } from '@/store/useAppStore'
import { cn } from '@/lib'
import { canUse3D } from '@/hooks/useWebGL'
import { Navbar } from './Navbar'
import { FloatingActions } from './FloatingActions'
import { SiteNavContext } from './SiteNavContext'

const IDS = SECTIONS.map((s) => s.id)

/** Contenedor del sitio: navbar, scroll propio, accesibilidad. Compone las secciones (children). */
export function SiteShell({ children }: { children: ReactNode }) {
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  const { active, progress } = useScrollSpy(container, IDS)
  const navigate = useNavigate()
  const { hash } = useLocation()
  const { a11y, setMode } = useAppStore()
  const [has3d] = useState(canUse3D)

  const goTo = useCallback(
    (id: SectionId, smooth = true) => {
      const el = document.getElementById(id)
      if (!container || !el) return
      container.scrollTo({
        top: id === 'inicio' ? 0 : el.offsetTop - 64,
        behavior: smooth ? 'smooth' : 'auto',
      })
    },
    [container],
  )

  const back = useCallback(() => navigate('/'), [navigate])

  useEffect(() => {
    setMode('site')
  }, [setMode])

  useEffect(() => {
    const id = hash.replace('#', '') as SectionId
    if (id && IDS.includes(id)) goTo(id, false)
  }, [hash, goTo])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && has3d && !document.querySelector('[role="dialog"]')) back()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [back, has3d])

  return (
    <div
      ref={setContainer}
      className={cn(
        'site fixed inset-0 z-30 overflow-y-auto overflow-x-hidden',
        a11y.contrast && 'hc',
        a11y.reducedMotion && 'rm',
      )}
    >
      <Navbar
        active={active}
        progress={progress}
        onNavigate={goTo}
        onBack={has3d ? back : undefined}
      />
      <main className="mx-auto max-w-[1080px] px-6" style={{ zoom: a11y.zoom }}>
        <SiteNavContext.Provider value={goTo}>{children}</SiteNavContext.Provider>
      </main>
      <FloatingActions
        showTop={progress > 5}
        onTop={() => container?.scrollTo({ top: 0, behavior: 'smooth' })}
      />
    </div>
  )
}
