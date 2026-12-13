import * as THREE from 'three'
import { PI, M, add, box, grp, canv, screenMat, type CanvasTex } from './helpers'

export interface MonitorParts {
  mon: THREE.Group
  mainC: CanvasTex
  termC: CanvasTex
  toyAnchor: THREE.Group
}

const CR = 8

export function buildMonitors(root: THREE.Object3D): MonitorParts {
  const mon = grp(root, 0, 0, -0.75)
  const plastic = M(0x0c0f1c, { roughness: 0.35, metalness: 0.4 })
  box(mon, 1.2, 0.05, 0.62, plastic, 0, 0.03, 0)
  box(mon, 0.22, 0.95, 0.1, plastic, 0, 0.53, -0.15)

  const hbz = Math.asin(1.7 / CR),
    hsc = Math.asin(1.62 / CR)
  const arcGeo = (rad: number, h: number, half: number) => {
    const g = new THREE.CylinderGeometry(rad, rad, h, 72, 1, true, PI - half, half * 2)
    g.translate(0, 0, CR)
    return g
  }
  const plasticD = plastic.clone()
  plasticD.side = THREE.DoubleSide
  const bezel = new THREE.Group()
  bezel.position.set(0, 1.65, 0)
  mon.add(bezel)
  const bzFront = plastic.clone()
  bzFront.side = THREE.BackSide
  bzFront.polygonOffset = true
  bzFront.polygonOffsetFactor = 1
  bzFront.polygonOffsetUnits = 1
  add(bezel, new THREE.Mesh(arcGeo(CR, 1.95, hbz), bzFront), 0, 0, 0).castShadow = false
  add(bezel, new THREE.Mesh(arcGeo(CR + 0.1, 1.95, hbz), plasticD), 0, 0, 0)
  ;[-1, 1].forEach((sy) => {
    const rg = new THREE.RingGeometry(CR, CR + 0.1, 48, 1, PI / 2 - hbz, hbz * 2)
    rg.rotateX(-PI / 2)
    rg.translate(0, sy * 0.975, CR)
    add(bezel, new THREE.Mesh(rg, plasticD), 0, 0, 0)
  })
  ;[-1, 1].forEach((sx) => {
    const pl = box(
      bezel,
      0.1,
      1.95,
      0.02,
      plastic,
      sx * (CR + 0.05) * Math.sin(hbz),
      0,
      CR - (CR + 0.05) * Math.cos(hbz),
    )
    pl.rotation.y = PI / 2 - sx * hbz
  })
  const mainC = canv(1024, 576)
  const sGeo = arcGeo(CR, 1.82, hsc)
  const suv = sGeo.attributes.uv!
  for (let ui = 0; ui < suv.count; ui++) suv.setX(ui, 1 - suv.getX(ui))
  const sMat = screenMat(mainC.t)
  sMat.side = THREE.BackSide
  const mainScreen = new THREE.Mesh(sGeo, sMat)
  mainScreen.position.set(0, 1.65, 0.004)
  mon.add(mainScreen)
  box(
    mon,
    1.1,
    0.06,
    0.12,
    new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0xfff1dd, emissiveIntensity: 1.3 }),
    0,
    2.73,
    0.02,
  )
  box(mon, 0.2, 0.1, 0.1, plastic, 0, 2.67, -0.02)

  // gato de juguete sobre el monitor (punto de anclaje)
  const toyAnchor = new THREE.Group()
  toyAnchor.position.set(1.2, 2.66, 0.045)
  mon.add(toyAnchor)

  // cables
  const cable = (pts: number[][], col: number) => {
    const cv = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])))
    const m = new THREE.Mesh(
      new THREE.TubeGeometry(cv, 40, 0.018, 6, false),
      M(col, { roughness: 0.8 }),
    )
    m.castShadow = true
    root.add(m)
  }
  cable(
    [
      [-0.3, 0.03, -0.9],
      [-0.3, 0.01, -0.2],
      [-0.5, 0.02, 0.1],
      [-0.6, 0.02, 0.25],
    ],
    0x0a0a0a,
  )
  cable(
    [
      [0.3, 0.03, -0.9],
      [0.5, 0.01, -0.3],
      [0.9, 0.02, 0.1],
      [1.55, 0.02, 0.45],
    ],
    0x0a0a0a,
  )
  cable(
    [
      [-0.7, 0.03, -1.0],
      [-1.4, 0.01, -0.8],
      [-2.1, 0.01, -0.6],
      [-2.4, 0.02, -0.5],
    ],
    0x15152a,
  )

  // monitor vertical (terminal)
  const mon2 = grp(root, -2.7, 0, -0.45, 0.5)
  box(mon2, 0.7, 0.05, 0.42, plastic, 0, 0.03, 0)
  box(mon2, 0.14, 0.75, 0.08, plastic, 0, 0.42, -0.05)
  box(mon2, 1.16, 2.02, 0.09, plastic, 0, 1.4, 0)
  const termC = canv(520, 960)
  const termScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.03, 1.9), screenMat(termC.t))
  termScreen.position.set(0, 1.4, 0.05)
  mon2.add(termScreen)
  return { mon, mainC, termC, toyAnchor }
}
