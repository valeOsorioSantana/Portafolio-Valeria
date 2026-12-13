import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { PROJECTS, type Project } from '@/data/projects'
import { ProjectModal } from './ProjectModal'
import { ShotLightbox } from './ShotLightbox'

interface Ctx {
  open: (id: Project['id']) => void
}
const ProjectModalContext = createContext<Ctx>({ open: () => {} })

/** Un único modal de detalle (y su visor de capturas) para la sección de proyectos. */
export function ProjectModalProvider({ children }: { children: ReactNode }) {
  const { t } = useTranslation('projects')
  const [project, setProject] = useState<Project | null>(null)
  const [zoom, setZoom] = useState<number | null>(null)
  const value = useMemo<Ctx>(
    () => ({ open: (id) => setProject(PROJECTS.find((p) => p.id === id) ?? null) }),
    [],
  )
  const shot = project && zoom !== null ? project.shots[zoom] : undefined
  return (
    <ProjectModalContext.Provider value={value}>
      {children}
      <ProjectModal
        project={project}
        onViewShot={setZoom}
        onClose={() => {
          setZoom(null)
          setProject(null)
        }}
      />
      <ShotLightbox
        shot={
          project && shot
            ? { src: shot.src, caption: t(`items.${project.id}.shots.${zoom}`) }
            : null
        }
        onClose={() => setZoom(null)}
      />
    </ProjectModalContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useProjectModal = () => useContext(ProjectModalContext)
