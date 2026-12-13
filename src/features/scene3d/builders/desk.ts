import * as THREE from 'three'
import { M, box, grp, canv, emissive } from './helpers'

export const legM = M(0x15172a, { roughness: 0.4, metalness: 0.5 })

export function buildDesk(root: THREE.Object3D) {
  const desk = grp(root, 0, 0, 0)
  const deskWood = M(0x8a5f3a, { roughness: 0.55, metalness: 0.05 })
  box(desk, 6.8, 0.14, 3, deskWood, 0, -0.07, 0)
  box(desk, 6.8, 0.03, 3, M(0x8b6540, { roughness: 0.7 }), 0, -0.155, 0)
  ;[
    [-3.2, -1.3],
    [-3.2, 1.3],
    [3.2, -1.3],
    [3.2, 1.3],
  ].forEach((p) => box(desk, 0.14, 2.46, 0.14, legM, p[0]!, -1.38, p[1]!))
  box(desk, 6.3, 0.9, 0.05, legM, 0, -0.75, -1.38)
  box(desk, 1.5, 1.55, 2.6, M(0x1d2038, { roughness: 0.5 }), 2.45, -0.95, 0)
  ;[0, 1, 2].forEach((k) => {
    box(desk, 1.4, 0.46, 0.03, M(0x242846, { roughness: 0.5 }), 2.45, -0.46 - k * 0.5, 1.31)
    box(
      desk,
      0.5,
      0.05,
      0.05,
      M(0x9aa6c8, { metalness: 0.8, roughness: 0.3 }),
      2.45,
      -0.46 - k * 0.5,
      1.36,
    )
  })
  box(desk, 6.6, 0.05, 0.05, emissive(0x22d3ee, 1.4), 0, -0.2, 1.47)
  box(desk, 6.6, 0.05, 0.05, emissive(0x8b5cf6, 1.4), 0, -0.2, -1.47)

  // desk mat "NOCTURNE"
  const matC = canv(1024, 340)
  const mx = matC.x
  const mg = mx.createLinearGradient(0, 0, 1024, 340)
  mg.addColorStop(0, '#0b1330')
  mg.addColorStop(0.5, '#241059')
  mg.addColorStop(1, '#0a2a44')
  mx.fillStyle = mg
  mx.fillRect(0, 0, 1024, 340)
  mx.strokeStyle = 'rgba(34,211,238,.25)'
  mx.lineWidth = 1
  for (let gx = 0; gx < 1024; gx += 32) {
    mx.beginPath()
    mx.moveTo(gx, 0)
    mx.lineTo(gx, 340)
    mx.stroke()
  }
  for (let gy = 0; gy < 340; gy += 32) {
    mx.beginPath()
    mx.moveTo(0, gy)
    mx.lineTo(1024, gy)
    mx.stroke()
  }
  mx.font = '700 44px system-ui'
  mx.fillStyle = 'rgba(244,114,182,.75)'
  mx.textAlign = 'right'
  mx.fillText('NOCTURNE', 990, 310)
  mx.strokeStyle = '#22d3ee'
  mx.lineWidth = 5
  mx.strokeRect(6, 6, 1012, 328)
  matC.t.needsUpdate = true
  box(
    desk,
    3.9,
    0.02,
    1.32,
    new THREE.MeshStandardMaterial({ map: matC.t, roughness: 0.9 }),
    0,
    0.01,
    0.58,
  )
  return desk
}
