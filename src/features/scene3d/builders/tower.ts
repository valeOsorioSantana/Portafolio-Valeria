import * as THREE from 'three'
import { PI, M, box, grp, emissive } from './helpers'

export interface TowerParts {
  tower: THREE.Group
  fans: { g: THREE.Group; ring: THREE.MeshStandardMaterial }[]
  towerSide: THREE.Mesh
}

export function buildTower(root: THREE.Object3D): TowerParts {
  const tower = grp(root, 2.7, 0, -0.7, -0.3)
  const darkM = M(0x0d1020, { roughness: 0.4, metalness: 0.5 })
  box(tower, 0.95, 1.9, 1.6, darkM, 0, 0.95, 0)
  box(tower, 0.9, 1.82, 0.04, M(0x05060d, { roughness: 0.6 }), 0, 0.95, 0.8)
  const fans: TowerParts['fans'] = []
  ;[0.4, 0.95, 1.5].forEach((fy) => {
    const f = new THREE.Group()
    f.position.set(0, fy, 0.83)
    tower.add(f)
    const ringMat = emissive(0x22d3ee, 1.6)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.025, 8, 36), ringMat)
    ring.castShadow = false
    f.add(ring)
    for (let b = 0; b < 7; b++) {
      const bl = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.22, 0.01),
        M(0x151a30, { roughness: 0.5 }),
      )
      const a = (b / 7) * PI * 2
      bl.position.set(Math.sin(a) * 0.13, Math.cos(a) * 0.13, 0)
      bl.rotation.z = -a
      bl.rotation.x = 0.25
      f.add(bl)
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 16), M(0x0a0a14))
    hub.rotation.x = PI / 2
    f.add(hub)
    fans.push({ g: f, ring: ringMat })
  })
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(0.94, 1.88),
    new THREE.MeshStandardMaterial({
      color: 0x9bb4ff,
      transparent: true,
      opacity: 0.1,
      roughness: 0.05,
      metalness: 0.9,
    }),
  )
  glass.position.set(0, 0.95, 0.86)
  tower.add(glass)
  box(tower, 0.5, 0.04, 0.03, emissive(0xf472b6, 1.5), 0, 1.84, 0.83)
  const towerSide = box(
    tower,
    0.02,
    1.7,
    1.4,
    emissive(0x8b5cf6, 0.25, { transparent: true, opacity: 0.5 }),
    -0.485,
    0.95,
    0,
  )
  return { tower, fans, towerSide }
}
