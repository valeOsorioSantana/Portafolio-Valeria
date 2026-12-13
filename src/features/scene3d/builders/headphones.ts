import * as THREE from 'three'
import { PI, M, box, cyl, sph, grp } from './helpers'

const earShape = (w: number, h: number, lean: number) => {
  const sh = new THREE.Shape()
  sh.moveTo(-w / 2, 0)
  sh.lineTo(w / 2, 0)
  sh.lineTo(lean, h)
  sh.lineTo(-w / 2, 0)
  return sh
}
const earOpt = (d: number): THREE.ExtrudeGeometryOptions => ({
  depth: d,
  bevelEnabled: true,
  bevelThickness: 0.01,
  bevelSize: 0.012,
  bevelSegments: 2,
})

/** Audífonos azules con orejas de gato sobre soporte metálico. */
export function buildHeadphones(root: THREE.Object3D) {
  const hp = grp(root, -3.1, 0, 0.35, 0.5)
  const blueM = M(0x2563eb, { roughness: 0.4, metalness: 0.2 })
  const blueD = M(0x1d4ed8, { roughness: 0.45, metalness: 0.2 })
  const blueGlow = new THREE.MeshStandardMaterial({
    color: 0x0b1d4a,
    emissive: 0x38bdf8,
    emissiveIntensity: 1,
  })
  const steel = () => M(0x9aa6c8, { metalness: 0.8, roughness: 0.3 })
  cyl(hp, 0.24, 0.26, 0.04, M(0x15172a, { metalness: 0.5 }), 0, 0.02, 0)
  cyl(hp, 0.03, 0.03, 1.2, steel(), 0, 0.62, 0)
  sph(hp, 0.05, steel(), 0, 1.22, 0)
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.05, 12, 36, PI), blueM)
  band.position.set(0, 0.96, 0)
  band.castShadow = true
  hp.add(band)
  box(hp, 0.16, 0.012, 0.07, blueGlow, 0, 1.213, 0)
  ;[-0.3, 0.3].forEach((sx) => {
    const cup = cyl(hp, 0.17, 0.17, 0.13, blueD, sx, 0.96, 0)
    cup.rotation.z = PI / 2
    const cap = cyl(hp, 0.135, 0.135, 0.025, blueM, sx * 1.17, 0.96, 0)
    cap.rotation.z = PI / 2
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.125, 0.011, 8, 32),
      new THREE.MeshStandardMaterial({
        color: 0x0b1d4a,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.7,
      }),
    )
    ring.rotation.y = PI / 2
    ring.position.set(sx * 1.2, 0.96, 0)
    hp.add(ring)
  })
  ;[-1, 1].forEach((s) => {
    const eg = new THREE.Group()
    eg.position.set(s * 0.16, 1.19, 0)
    eg.rotation.z = -s * 0.42
    hp.add(eg)
    const g1 = new THREE.ExtrudeGeometry(earShape(0.24, 0.25, s * 0.02), earOpt(0.05))
    g1.translate(0, 0, -0.025)
    const ear = new THREE.Mesh(g1, blueM)
    ear.castShadow = true
    eg.add(ear)
    const innerM = new THREE.MeshStandardMaterial({
      color: 0xbfdbfe,
      emissive: 0x60a5fa,
      emissiveIntensity: 0.18,
      roughness: 0.85,
    })
    ;[1, -1].forEach((f) => {
      const g2 = new THREE.ExtrudeGeometry(earShape(0.13, 0.15, s * 0.012), {
        depth: 0.006,
        bevelEnabled: false,
      })
      g2.translate(0, 0.045, 0)
      const inn = new THREE.Mesh(g2, innerM)
      inn.position.z = f > 0 ? 0.0415 : -0.0475
      eg.add(inn)
    })
  })
  return hp
}
