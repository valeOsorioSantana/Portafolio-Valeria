import { RADAR, radarPoint, splitLabel, textAnchor, toPoints } from './radarGeometry'
import { cn } from '@/lib'

export interface RadarDatum {
  label: string
  value: number
}
interface Props {
  data: RadarDatum[]
  label: string
  highlighted: number | null
  onHover: (i: number | null) => void
  /** Habilidad cuyo porcentaje se muestra (clic). */
  selected: number | null
  onSelect: (i: number | null) => void
}

/** Radar SVG propio, presentacional (sin conocer de dónde vienen los datos). */
export function Radar({ data, label, highlighted, onHover, selected, onSelect }: Props) {
  const n = data.length
  return (
    <svg
      viewBox="-78 -36 556 472"
      role="img"
      aria-label={label}
      className="radar block h-auto w-full overflow-visible"
    >
      {RADAR.rings.map((k) => (
        <polygon
          key={k}
          className="ring"
          points={toPoints(data.map((_, i) => radarPoint(i, n, k)))}
        />
      ))}
      {data.map((_, i) => {
        const [x, y] = radarPoint(i, n, 1)
        return <line key={i} className="ax" x1={RADAR.cx} y1={RADAR.cy} x2={x} y2={y} />
      })}
      <polygon className="poly" points={toPoints(data.map((d, i) => radarPoint(i, n, d.value)))} />
      {data.map((d, i) => {
        const [x, y] = radarPoint(i, n, d.value)
        const [lx, ly] = radarPoint(i, n, RADAR.labelScale)
        const lines = splitLabel(d.label)
        return (
          <g key={d.label}>
            <circle
              className={cn('pt', highlighted === i && 'hl')}
              data-testid={`pt-${i}`}
              cx={x}
              cy={y}
              r={7}
              onMouseEnter={() => onHover(i)}
              onMouseLeave={() => onHover(null)}
              onClick={() => onSelect(selected === i ? null : i)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelect(selected === i ? null : i)
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`${d.label}: ${Math.round(d.value * 100)} %`}
              aria-pressed={selected === i}
            />
            <text y={ly + 4 - (lines.length - 1) * 8} textAnchor={textAnchor(i, n)}>
              {lines.map((line, j) => (
                <tspan key={line} x={lx} dy={j === 0 ? 0 : 16}>
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        )
      })}
      {selected !== null && data[selected] && (
        <ValueBubble
          point={radarPoint(selected, n, data[selected].value)}
          percent={Math.round(data[selected].value * 100)}
        />
      )}
    </svg>
  )
}

/** Globo con el porcentaje, colocado hacia el centro del radar para no chocar con las etiquetas. */
function ValueBubble({ point: [x, y], percent }: { point: [number, number]; percent: number }) {
  const dx = RADAR.cx - x
  const dy = RADAR.cy - y
  const len = Math.hypot(dx, dy) || 1
  const bx = x + (dx / len) * 36
  const by = y + (dy / len) * 36
  return (
    <g className="pointer-events-none" aria-hidden>
      <rect x={bx - 28} y={by - 14} width={56} height={28} rx={9} className="bubble" />
      <text x={bx} y={by + 5} textAnchor="middle" className="bubble-t">
        {percent} %
      </text>
    </g>
  )
}
