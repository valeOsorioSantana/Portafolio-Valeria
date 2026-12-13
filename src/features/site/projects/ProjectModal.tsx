import { useTranslation } from 'react-i18next'
import { Modal } from '@/components/ui/Modal'
import { Chip } from '@/components/ui/Chip'
import type { Project } from '@/data/projects'

const h5 =
  'mb-[7px] mt-[22px] font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-ac'
const linkCls =
  'inline-block rounded-[10px] border border-ln px-3.5 py-2.5 font-mono text-[13px] font-semibold text-ac no-underline hover:border-ac'

export function ProjectModal({
  project,
  onViewShot,
  onClose,
}: {
  project: Project | null
  onViewShot: (index: number) => void
  onClose: () => void
}) {
  const { t } = useTranslation('projects')
  if (!project) return null
  const base = `items.${project.id}`
  const did = t(`${base}.did`, { returnObjects: true }) as unknown as string[]
  const tag = t(`filters.${project.category}`).toUpperCase()
  return (
    <Modal open title={t(`${base}.title`)} onClose={onClose}>
      <div className="font-mono text-xs font-semibold tracking-[.16em] text-ac">
        {tag} · {t(`${base}.period`)}
      </div>
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2 [&>*:only-child]:sm:col-span-2">
        {project.shots.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => onViewShot(i)}
            aria-label={`${t(`${base}.shots.${i}`)} · ${t('modal.viewShot')}`}
            className="group relative block cursor-pointer overflow-hidden rounded-xl border border-ln p-0"
          >
            <img
              src={s.src}
              alt={t(`${base}.shots.${i}`)}
              style={{ objectPosition: s.focus ?? '50% 0%' }}
              className="block aspect-[16/8] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-2 right-2 rounded-lg bg-[rgba(8,3,18,.8)] px-2.5 py-1.5 font-mono text-[11.5px] font-semibold text-ac">
              {t('modal.viewShot')}
            </span>
          </button>
        ))}
      </div>
      <h5 className={h5}>{t('modal.context')}</h5>
      <p className="text-[15px] leading-[1.7] text-mu">{t(`${base}.context`)}</p>
      <h5 className={h5}>{t('modal.did')}</h5>
      <ul className="list-disc space-y-1.5 pl-5 text-[15px] leading-[1.7] text-mu">
        {did.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <h5 className={h5}>{t('modal.result')}</h5>
      <p className="text-[15px] leading-[1.7] text-mu">{t(`${base}.result`)}</p>
      <h5 className={h5}>{t('modal.stack')}</h5>
      <div className="flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </div>
      {project.links && (
        <div className="mt-[22px] flex flex-wrap gap-2.5">
          {project.links.repo && (
            <a className={linkCls} href={project.links.repo} target="_blank" rel="noreferrer">
              {t('modal.repo')}
            </a>
          )}
          {project.links.repoBack && (
            <a className={linkCls} href={project.links.repoBack} target="_blank" rel="noreferrer">
              {t('modal.repoBack')}
            </a>
          )}
          {project.links.repoFront && (
            <a className={linkCls} href={project.links.repoFront} target="_blank" rel="noreferrer">
              {t('modal.repoFront')}
            </a>
          )}
          {project.links.demo && (
            <a className={linkCls} href={project.links.demo} target="_blank" rel="noreferrer">
              {t('modal.demo')}
            </a>
          )}
        </div>
      )}
    </Modal>
  )
}
