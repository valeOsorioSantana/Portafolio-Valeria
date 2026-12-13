import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Section } from '@/components/common/Section'
import { SectionHeading } from '@/components/common/SectionHeading'
import { PROJECTS, type FilterId } from '@/data/projects'
import { ProjectFilters } from './ProjectFilters'
import { ProjectCard } from './ProjectCard'
import { useProjectModal } from './useProjectModal'

export function ProjectsSection() {
  const { t } = useTranslation('projects')
  const [filter, setFilter] = useState<FilterId>('all')
  const { open } = useProjectModal()
  return (
    <Section id="proyectos">
      <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />
      <ProjectFilters value={filter} onChange={setFilter} />
      <div className="grid grid-flow-dense grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {PROJECTS.map((p, i) => (
          <ProjectCard
            key={p.id}
            project={p}
            index={i}
            hidden={filter !== 'all' && filter !== p.category}
            onOpen={() => open(p.id)}
          />
        ))}
      </div>
    </Section>
  )
}
