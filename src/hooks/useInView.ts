import { useEffect, useRef, useState, type RefObject } from 'react'

/** true cuando el elemento entra una vez en el viewport (o en el contenedor `root`). */
export function useInView<T extends Element>(
  opts: { root?: RefObject<Element | null>; threshold?: number } = {},
): [RefObject<T>, boolean] {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    if (typeof IntersectionObserver === 'undefined') return setSeen(true)
    const io = new IntersectionObserver(
      (es) => es.some((e) => e.isIntersecting) && (setSeen(true), io.disconnect()),
      { root: opts.root?.current ?? null, threshold: opts.threshold ?? 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [seen, opts.root, opts.threshold])
  return [ref, seen]
}
