import type { CanvasTex } from '../builders/helpers'

const TERM = [
  '$ git clone xisti-backend',
  'Cloning... done.',
  '$ npm install',
  'added packages',
  '$ npm test',
  'PASS  trips',
  'PASS  auth',
  '$ docker build -t backend .',
  'Step 5/9 : RUN npm ci',
  'Successfully built',
  '$ git push origin main',
  '▶ Actions: lint · test · build',
  '✔ imagen lista para desplegar',
  '{"status": "ok"}',
  '$ _',
]

let tChars = 0
export function drawTerm(c: CanvasTex, t: number) {
  const x = c.x
  x.fillStyle = '#070a14'
  x.fillRect(0, 0, 520, 960)
  x.fillStyle = '#0e1526'
  x.fillRect(0, 0, 520, 40)
  x.fillStyle = '#7c8aa8'
  x.font = '600 15px monospace'
  x.fillText('● terminal — bash', 16, 26)
  tChars += 0.9
  const cyc = TERM.join('\n').length + 40
  const pos = Math.floor(tChars) % cyc
  const lines: string[] = []
  let shown = 0
  for (const L of TERM) {
    if (shown + L.length <= pos) {
      lines.push(L)
      shown += L.length + 1
    } else {
      lines.push(L.slice(0, Math.max(0, pos - shown)))
      break
    }
  }
  const vis = lines.slice(-30)
  x.font = '15px monospace'
  vis.forEach((L, k) => {
    x.fillStyle =
      L[0] === '$'
        ? '#22d3ee'
        : L[0] === '✔' || L[0] === '▶'
          ? '#34d399'
          : L[0] === '{'
            ? '#fde047'
            : '#9fb0d0'
    x.fillText(L, 16, 72 + k * 28)
  })
  if (Math.floor(t * 2) % 2 === 0) {
    x.fillStyle = '#22d3ee'
    x.fillRect(16 + (vis[vis.length - 1] ?? '').length * 9, 72 + (vis.length - 1) * 28 - 14, 9, 18)
  }
  c.t.needsUpdate = true
}
