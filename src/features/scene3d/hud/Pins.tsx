import { useTranslation } from 'react-i18next'
import { HOTSPOTS } from '../views'
import type { SceneController } from '../SceneController'

/** Pines numerados sobre cada hotspot; su posición la actualiza SceneContents cada frame. */
export function Pins({
  controller,
  onOpen,
}: {
  controller: SceneController
  onOpen: (id: (typeof HOTSPOTS)[number]['id']) => void
}) {
  const { t } = useTranslation('scene')
  return (
    <div className="absolute inset-0">
      {HOTSPOTS.map((h) => (
        <div
          key={h.id}
          ref={(el) => {
            if (el) controller.pins.set(h.id, el)
            else controller.pins.delete(h.id)
          }}
          className="pin"
          role="button"
          tabIndex={0}
          aria-label={t(`hotspots.${h.id}`)}
          onClick={() => onOpen(h.id)}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpen(h.id)}
          onPointerEnter={() => {
            controller.pinHover = h.id
          }}
          onPointerLeave={() => {
            if (controller.pinHover === h.id) controller.pinHover = null
          }}
        >
          <i>{h.n}</i>
          <span>{t(`hotspots.${h.id}`)}</span>
        </div>
      ))}
    </div>
  )
}
