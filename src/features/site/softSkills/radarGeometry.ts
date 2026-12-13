export const RADAR = {
  R: 165,
  cx: 200,
  cy: 200,
  labelScale: 1.17,
  rings: [0.25, 0.5, 0.75, 1] as const,
}

export function radarPoint(i: number, n: number, k: number): [number, number] {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / n
  return [RADAR.cx + Math.cos(a) * RADAR.R * k, RADAR.cy + Math.sin(a) * RADAR.R * k]
}

export function textAnchor(i: number, n: number): 'start' | 'middle' | 'end' {
  const c = Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / n)
  return Math.abs(c) < 0.3 ? 'middle' : c > 0 ? 'start' : 'end'
}

export const toPoints = (pts: [number, number][]) => pts.map((p) => p.join(',')).join(' ')

/** Parte una etiqueta larga en dos líneas (por la palabra central) para que no se salga del recuadro. */
export function splitLabel(label: string): string[] {
  const words = label.split(' ')
  if (words.length < 2 || label.length <= 12) return [label]
  const half = label.length / 2
  let best = 1
  let acc = 0
  let diff = Infinity
  for (let i = 1; i < words.length; i++) {
    acc = words.slice(0, i).join(' ').length
    if (Math.abs(acc - half) < diff) {
      diff = Math.abs(acc - half)
      best = i
    }
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')]
}
