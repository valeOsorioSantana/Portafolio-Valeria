import { useTranslation } from 'react-i18next'
import { cn } from '@/lib'

const fab =
  'grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-ln bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] font-mono text-sm font-semibold text-tx backdrop-blur-[10px] hover:border-ac'

export function ScrollTopButton({ showTop, onTop }: { showTop: boolean; onTop: () => void }) {
  const { t } = useTranslation()
  return (
    <button
      type="button"
      aria-label={t('a11y.top')}
      className={cn(
        fab,
        'transition-opacity',
        showTop ? 'opacity-100' : 'pointer-events-none opacity-0',
      )}
      onClick={onTop}
    >
      ↑
    </button>
  )
}
