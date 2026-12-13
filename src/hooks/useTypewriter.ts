import { useEffect, useState } from 'react'

/** Escribe y borra en bucle una lista de palabras. */
export function useTypewriter(words: readonly string[], active = true, speed = 110): string {
  const [state, setState] = useState({ word: 0, chars: 0, deleting: false })

  useEffect(() => {
    if (!active || words.length === 0) return
    const id = setInterval(() => {
      setState((s) => {
        const w = words[s.word] ?? ''
        if (!s.deleting)
          return s.chars + 1 >= w.length
            ? { ...s, chars: w.length, deleting: true }
            : { ...s, chars: s.chars + 1 }
        return s.chars - 1 <= 0
          ? { word: (s.word + 1) % words.length, chars: 0, deleting: false }
          : { ...s, chars: s.chars - 1 }
      })
    }, speed)
    return () => clearInterval(id)
  }, [words, active, speed])

  return (words[state.word] ?? '').slice(0, state.chars)
}
