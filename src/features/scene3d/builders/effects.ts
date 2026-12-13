import * as THREE from 'three'
import { canv, rnd } from './helpers'

export interface EffectsParts {
  shoot: THREE.Mesh
  dust: THREE.Points
  state: { next: number; t: number; x: number; y: number }
}

export function buildEffects(root: THREE.Object3D): EffectsParts {
  const ssC = canv(256, 8)
  const g = ssC.x.createLinearGradient(0, 0, 256, 0)
  g.addColorStop(0, 'rgba(255,255,255,0)')
  g.addColorStop(1, 'rgba(255,255,255,1)')
  ssC.x.fillStyle = g
  ssC.x.fillRect(0, 2, 256, 4)
  ssC.t.needsUpdate = true
  const shoot = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 0.05),
    new THREE.MeshBasicMaterial({
      map: ssC.t,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0,
    }),
  )
  shoot.position.z = -3.25
  root.add(shoot)

  const N = 170,
    pp = new Float32Array(N * 3)
  for (let i = 0; i < N; i++) {
    pp[i * 3] = (rnd() - 0.5) * 14
    pp[i * 3 + 1] = rnd() * 8 - 2
    pp[i * 3 + 2] = (rnd() - 0.5) * 8
  }
  const pg = new THREE.BufferGeometry()
  pg.setAttribute('position', new THREE.BufferAttribute(pp, 3))
  const dust = new THREE.Points(
    pg,
    new THREE.PointsMaterial({
      size: 0.045,
      color: 0x9bb8ff,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    }),
  )
  root.add(dust)
  return { shoot, dust, state: { next: 3, t: -9, x: 5, y: 3 } }
}
