import { useEffect, useState } from 'react'
import type { SectionId } from '@/config/sections'

/** Devuelve la sección activa a partir de la posición de scroll del contenedor. */
export function pickActive(
  tops: { id: SectionId; top: number }[],
  scrollTop: number,
  offset = 120,
  atBottom = false,
): SectionId {
  if (atBottom && tops.length) return tops[tops.length - 1]!.id
  let active = tops[0]?.id ?? 'inicio'
  for (const t of tops) if (t.top - offset <= scrollTop) active = t.id
  return active
}

export function useScrollSpy(container: HTMLElement | null, ids: readonly SectionId[]) {
  const [active, setActive] = useState<SectionId>(ids[0] ?? 'inicio')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!container) return
    const onScroll = () => {
      const tops = ids.flatMap((id) => {
        const el = document.getElementById(id)
        return el ? [{ id, top: el.offsetTop }] : []
      })
      const atBottom = container.scrollTop + container.clientHeight >= container.scrollHeight - 4
      setActive(pickActive(tops, container.scrollTop, 120, atBottom))
      const h = container.scrollHeight - container.clientHeight
      setProgress(h > 0 ? (container.scrollTop / h) * 100 : 0)
    }
    onScroll()
    container.addEventListener('scroll', onScroll, { passive: true })
    return () => container.removeEventListener('scroll', onScroll)
  }, [container, ids])

  return { active, progress }
}
