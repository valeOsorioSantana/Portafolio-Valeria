import { useTranslation } from 'react-i18next'
import { FILTERS, type FilterId } from '@/data/projects'
import { cn } from '@/lib'

export function ProjectFilters({
  value,
  onChange,
}: {
  value: FilterId
  onChange: (f: FilterId) => void
}) {
  const { t } = useTranslation('projects')
  return (
    <div role="group" className="-mt-2 mb-6 flex flex-wrap gap-2">
      {FILTERS.map((f) => (
        <button
          key={f}
          type="button"
          aria-pressed={value === f}
          onClick={() => onChange(f)}
          className={cn(
            'cursor-pointer rounded-full border border-ln px-[15px] py-2 font-mono text-[12.5px] font-semibold text-mu transition hover:text-tx',
            value === f && 'border-ac bg-ac text-[#06101f] hover:text-[#06101f]',
          )}
        >
          {t(`filters.${f}`)}
        </button>
      ))}
    </div>
  )
}
