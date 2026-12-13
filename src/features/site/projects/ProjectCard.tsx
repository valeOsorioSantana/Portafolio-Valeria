import { useTranslation } from 'react-i18next'
import { Chip } from '@/components/ui/Chip'
import { cn } from '@/lib'
import type { BentoLayout, Project } from '@/data/projects'

const LAYOUT: Record<BentoLayout, string> = {
  feature: 'sm:col-span-2 lg:col-span-3 lg:row-span-2',
  wide: 'lg:col-span-3',
  normal: 'lg:col-span-3',
  banner: 'lg:col-span-3',
}

interface Props {
  project: Project
  index: number
  hidden: boolean
  onOpen: () => void
}

/** Tarjeta con la captura como protagonista; el detalle completo está en el modal. */
export function ProjectCard({ project, index, hidden, onOpen }: Props) {
  const { t } = useTranslation('projects')
  const feature = project.layout === 'feature'
  const shots = feature ? project.shots : project.shots.slice(0, 1)
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        'group relative flex cursor-pointer flex-col overflow-hidden rounded-[18px] border border-ln bg-gradient-to-br from-[rgba(139,92,246,.09)] to-[rgba(168,85,247,.03)] p-0 text-left text-inherit transition duration-300 hover:-translate-y-[5px] hover:border-[rgba(168,85,247,.4)] hover:shadow-[0_20px_40px_-24px_var(--ac)]',
        LAYOUT[project.layout],
        hidden && 'hidden',
      )}
    >
      <span className={cn('flex flex-col gap-px bg-ln', feature && 'flex-1')}>
        {shots.map((shot, i) => (
          <span
            key={shot.src}
            className={cn(
              'relative block overflow-hidden bg-black/30',
              'aspect-[16/9]',
              feature && 'lg:aspect-auto lg:min-h-[200px] lg:flex-1',
            )}
          >
            <img
              src={shot.src}
              alt={t(`items.${project.id}.shots.${i}`)}
              loading="lazy"
              style={{ objectPosition: shot.focus ?? '50% 0%' }}
              className="absolute inset-0 block h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
            />
          </span>
        ))}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[rgba(6,3,14,.55)] to-transparent"
        />
      </span>
      <span className="absolute left-4 top-3.5 rounded-lg bg-[rgba(8,3,18,.7)] px-2 py-1 font-mono text-[11px] font-semibold text-ac backdrop-blur-sm">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="block p-5">
        <h3 className={cn('mb-3 font-bold', feature ? 'text-[24px]' : 'text-xl')}>
          {t(`items.${project.id}.title`)}
        </h3>
        <span className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, feature ? 8 : 5).map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </span>
        <span className="mt-3.5 block font-mono text-xs font-semibold text-ac">{t('more')}</span>
      </span>
    </button>
  )
}
