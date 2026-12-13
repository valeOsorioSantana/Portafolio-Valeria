import { useAppStore } from '@/store/useAppStore'
import { cn } from '@/lib'
import { TitlePanel } from './TitlePanel'
import { Pins } from './Pins'
import { ViewSwitcher } from './ViewSwitcher'
import { HintPanel } from './HintPanel'
import type { SceneController } from '../SceneController'
import type { HotspotId } from '../views'

interface Props {
  controller: SceneController
  onOpen: (id: HotspotId) => void
}

/** Capa DOM sobre el canvas: composición de paneles. Se oculta al acercarse al monitor. */
export function Hud({ controller, onOpen }: Props) {
  const mode = useAppStore((s) => s.mode)
  return (
    <div
      className={cn(
        'pointer-events-none fixed inset-0 z-[5] text-[#e6edf7] transition-opacity duration-500',
        mode !== 'desk' && 'opacity-0',
      )}
    >
      <TitlePanel />
      <Pins controller={controller} onOpen={onOpen} />
      <ViewSwitcher controller={controller} />
      <HintPanel />
    </div>
  )
}
