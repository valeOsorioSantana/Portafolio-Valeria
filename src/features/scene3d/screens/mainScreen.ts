import { rr, type CanvasTex } from '../builders/helpers'

/** Pantalla del monitor principal: mini versión del portafolio. */
export function drawMain(c: CanvasTex, t: number, hoverMon: number) {
  const x = c.x,
    W = 1024,
    H = 576
  x.fillStyle = '#070b14'
  x.fillRect(0, 0, W, H)
  const g = x.createRadialGradient(800, 110, 10, 800, 110, 440)
  g.addColorStop(0, 'rgba(139,92,246,.38)')
  g.addColorStop(1, 'rgba(139,92,246,0)')
  x.fillStyle = g
  x.fillRect(0, 0, W, H)
  const g2 = x.createRadialGradient(80, 560, 10, 80, 560, 360)
  g2.addColorStop(0, 'rgba(34,211,238,.2)')
  g2.addColorStop(1, 'rgba(34,211,238,0)')
  x.fillStyle = g2
  x.fillRect(0, 0, W, H)
  x.fillStyle = '#0e1526'
  x.fillRect(0, 0, W, 36)
  ;['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => {
    x.fillStyle = col
    x.beginPath()
    x.arc(18 + i * 18, 18, 5, 0, 7)
    x.fill()
  })
  rr(x, 90, 7, 360, 22, 6)
  x.fillStyle = '#17213a'
  x.fill()
  x.fillStyle = '#7c8aa8'
  x.font = '13px monospace'
  x.textAlign = 'left'
  x.fillText('github.com/valeOsorioSantana', 104, 23)
  x.fillStyle = '#a8b6d3'
  x.font = '600 13px system-ui'
  ;['Inicio', 'Proyectos', 'Stack', 'Contacto'].forEach((s, i) => x.fillText(s, 610 + i * 92, 23))
  x.fillStyle = '#22d3ee'
  x.font = '600 13px monospace'
  x.fillText('● DISPONIBLE PARA NUEVOS RETOS', 48, 112)
  x.fillStyle = '#f4f7ff'
  x.font = '700 58px system-ui'
  x.fillText('Backend & Full Stack', 48, 182)
  const tg = x.createLinearGradient(48, 0, 420, 0)
  tg.addColorStop(0, '#22d3ee')
  tg.addColorStop(1, '#8b5cf6')
  x.fillStyle = tg
  x.fillText('Developer', 48, 244)
  const sub = 'Java · Node.js · Python · React · Docker'
  x.fillStyle = '#8a98b3'
  x.font = '19px system-ui'
  x.fillText(sub, 48, 284)
  if (Math.floor(t * 2) % 2 === 0) {
    x.fillStyle = '#22d3ee'
    x.fillRect(48 + x.measureText(sub).width + 6, 268, 10, 20)
  }
  ;[
    ['AquíCreamos', 'FastAPI · React'],
    ['Xisti', 'Node · WebSockets'],
    ['TicketLite', 'Spring Boot'],
  ].forEach((cd, i) => {
    const cx = 48 + i * 310
    rr(x, cx, 330, 286, 120, 12)
    x.fillStyle = 'rgba(255,255,255,.04)'
    x.fill()
    x.strokeStyle = i === 1 ? 'rgba(139,92,246,.7)' : 'rgba(34,211,238,.35)'
    x.lineWidth = 2
    x.stroke()
    x.fillStyle = '#e6edf7'
    x.font = '700 22px system-ui'
    x.fillText(cd[0]!, cx + 20, 375)
    x.fillStyle = '#7c8aa8'
    x.font = '15px monospace'
    x.fillText(cd[1]!, cx + 20, 402)
    x.fillStyle = 'rgba(255,255,255,.12)'
    x.fillRect(cx + 20, 422, 160, 6)
    x.fillRect(cx + 20, 434, 100, 6)
  })
  const pulse = 0.55 + 0.45 * Math.sin(t * 3)
  rr(x, 260, 494, 504, 46, 10)
  x.fillStyle = 'rgba(34,211,238,' + (0.1 + 0.12 * pulse + hoverMon * 0.2) + ')'
  x.fill()
  x.strokeStyle = 'rgba(34,211,238,' + (0.6 + 0.4 * pulse) + ')'
  x.lineWidth = 2
  x.stroke()
  x.fillStyle = '#22d3ee'
  x.font = '600 16px monospace'
  x.textAlign = 'center'
  x.fillText('▶  CLIC EN LA PANTALLA PARA ENTRAR', 512, 523)
  x.textAlign = 'left'
  x.fillStyle = 'rgba(0,0,0,.14)'
  for (let y = 0; y < H; y += 4) x.fillRect(0, y, W, 1)
  const sy = ((t * 90) % (H + 80)) - 40
  const sg = x.createLinearGradient(0, sy - 30, 0, sy + 30)
  sg.addColorStop(0, 'rgba(255,255,255,0)')
  sg.addColorStop(0.5, 'rgba(255,255,255,.05)')
  sg.addColorStop(1, 'rgba(255,255,255,0)')
  x.fillStyle = sg
  x.fillRect(0, sy - 30, W, 60)
  if (hoverMon > 0) {
    x.fillStyle = 'rgba(120,220,255,' + hoverMon * 0.07 + ')'
    x.fillRect(0, 0, W, H)
  }
  c.t.needsUpdate = true
}
