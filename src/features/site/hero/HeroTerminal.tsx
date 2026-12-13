import { useEffect, useState } from 'react'
import { Terminal } from '@/components/common/Terminal'
import { HERO_TERMINAL } from '@/data/heroTerminal'

const TOTAL = HERO_TERMINAL.reduce((n, l) => n + l.reduce((m, t) => m + t.text.length, 0) + 1, 0)

/** Terminal que "escribe" su contenido caracter a caracter. */
export function HeroTerminal({ title = 'xisti.ts' }: { title?: string }) {
  const [typed, setTyped] = useState(0)
  useEffect(() => {
    const t0 = performance.now()
    const id = setInterval(() => {
      const i = Math.min(TOTAL, Math.floor((performance.now() - t0) / 14))
      setTyped(i)
      if (i >= TOTAL) clearInterval(id)
    }, 60)
    return () => clearInterval(id)
  }, [])

  let left = typed
  return (
    <Terminal title={title}>
      {HERO_TERMINAL.map((line, li) => {
        if (left <= 0) return null
        const out = line.map((tok, ti) => {
          const shown = tok.text.slice(0, Math.max(0, left))
          left -= tok.text.length
          return shown ? (
            <span key={ti} className={`tok-${tok.tone}`}>
              {shown}
            </span>
          ) : null
        })
        left -= 1
        return <div key={li}>{out.length ? out : '\u00A0'}</div>
      })}
    </Terminal>
  )
}
