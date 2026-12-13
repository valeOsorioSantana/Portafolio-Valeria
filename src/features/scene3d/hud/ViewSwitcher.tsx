import { useTranslation } from 'react-i18next'
import { useAppStore } from '@/store/useAppStore'
import { VIEW_IDS } from '../views'
import { cn } from '@/lib'
import type { SceneController } from '../SceneController'

export function ViewSwitcher({ controller }: { controller: SceneController }) {
  const { t } = useTranslation('scene')
  const view = useAppStore((s) => s.view)
  return (
    <div className="hud-panel pointer-events-auto absolute bottom-[18px] left-1/2 flex w-max max-w-[calc(100%-24px)] -translate-x-1/2 gap-1 p-1.5 max-sm:gap-0.5 max-sm:p-1">
      {VIEW_IDS.map((v) => (
        <button
          key={v}
          type="button"
          aria-pressed={view === v}
          className={cn(
            'hud-btn whitespace-nowrap max-sm:flex-1 max-sm:!px-2 max-sm:!text-[11px] max-[350px]:!px-1.5 max-[350px]:!text-[10px]',
            view === v && 'on-cyan',
          )}
          onClick={() => controller.goView(v)}
        >
          {v === 'home' ? (
            <>
              <span className="max-sm:hidden">{t('views.home')}</span>
              <span className="sm:hidden">{t('views.homeShort')}</span>
            </>
          ) : (
            t(`views.${v}`)
          )}
        </button>
      ))}
    </div>
  )
}
