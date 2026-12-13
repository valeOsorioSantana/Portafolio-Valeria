import * as THREE from 'three'
import { PI, M, add, sph, cyl, grp, canv, rnd, FY } from './helpers'

const blob = (
  x: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  col: string,
  rot = 0,
) => {
  x.fillStyle = col
  x.beginPath()
  x.ellipse(cx, cy, rx, ry, rot, 0, 7)
  x.fill()
}

function calicoTex(head: boolean) {
  const t = canv(512, 256),
    x = t.x
  x.fillStyle = '#f6f2ea'
  x.fillRect(0, 0, 512, 256)
  let i: number
  if (head) {
    blob(x, 120, 40, 130, 80, '#e07a1f')
    blob(x, 420, 45, 100, 70, '#2b1f19')
    blob(x, 256, 10, 70, 40, '#8a5a30')
    x.fillStyle = '#3a2a20'
    for (i = 0; i < 6; i++) x.fillRect(232 + i * 11, 0, 5, 62)
    blob(x, 256, 185, 95, 72, '#fbf8f2')
  } else {
    for (i = 0; i < 10; i++)
      blob(x, rnd() * 512, rnd() * 125, 38 + rnd() * 45, 22 + rnd() * 26, '#e07a1f', rnd())
    for (i = 0; i < 7; i++)
      blob(x, rnd() * 512, rnd() * 110, 30 + rnd() * 36, 20 + rnd() * 22, '#2a1d17', rnd())
    x.strokeStyle = 'rgba(30,20,15,.5)'
    x.lineWidth = 7
    for (i = 0; i < 22; i++) {
      x.beginPath()
      x.moveTo(i * 24, 0)
      x.lineTo(i * 24 + 6, 95)
      x.stroke()
    }
  }
  t.t.needsUpdate = true
  return t.t
}

function grayTex(head: boolean) {
  const t = canv(512, 256),
    x = t.x
  x.fillStyle = '#8b8e9b'
  x.fillRect(0, 0, 512, 256)
  blob(x, 90, 60, 90, 50, 'rgba(200,150,110,.35)', 0.3)
  blob(x, 420, 80, 80, 40, 'rgba(200,150,110,.3)', -0.2)
  x.fillStyle = 'rgba(70,72,88,.55)'
  for (let i = 0; i < 26; i++)
    x.fillRect(i * 20 + (i % 2) * 4, 0, 8, head ? 70 : 120 + (i % 3) * 14)
  if (head) {
    blob(x, 256, 185, 100, 70, '#f4f4f7')
    blob(x, 256, 120, 26, 60, '#e9e9ee')
  } else blob(x, 256, 205, 120, 100, '#f4f4f7')
  t.t.needsUpdate = true
  return t.t
}

const furMat = (tex: THREE.Texture) => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 })

function mkHead(
  parent: THREE.Object3D,
  x: number,
  y: number,
  z: number,
  tex: THREE.Texture,
  earS: number,
  WHITE: THREE.Material,
  PINK: THREE.Material,
) {
  void WHITE
  const h = new THREE.Group()
  h.position.set(x, y, z)
  parent.add(h)
  const fur = furMat(tex)
  const sk = new THREE.Mesh(new THREE.SphereGeometry(0.27, 28, 20), fur)
  sk.scale.set(1, 0.9, 1.08)
  sk.castShadow = true
  h.add(sk)
  ;[-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.105 * earS, 0.22 * earS, 4), fur)
    ear.position.set(-0.03, 0.27, s * 0.15)
    ear.rotation.set(s * 0.3, 0.78, 0)
    ear.castShadow = true
    h.add(ear)
    const inn = new THREE.Mesh(new THREE.ConeGeometry(0.06 * earS, 0.15 * earS, 4), PINK)
    inn.position.set(-0.005, 0.265, s * 0.152)
    inn.rotation.set(s * 0.3, 0.78, 0)
    h.add(inn)
    for (let k = -1; k <= 1; k++) {
      const w = new THREE.Mesh(
        new THREE.CylinderGeometry(0.004, 0.004, 0.34, 4),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 }),
      )
      w.rotation.x = PI / 2
      w.rotation.z = k * 0.12
      w.position.set(0.25, -0.06 + k * 0.022, s * 0.2)
      h.add(w)
    }
  })
  sph(h, 0.03, PINK, 0.268, -0.03, 0, 0.7, 0.7, 1).castShadow = false
  const eg = new THREE.Group()
  h.add(eg)
  ;[-1, 1].forEach((s) => {
    sph(
      eg,
      0.054,
      new THREE.MeshStandardMaterial({
        color: 0xb9c93a,
        emissive: 0x7a8a10,
        emissiveIntensity: 0.45,
        roughness: 0.3,
      }),
      0.228,
      0.045,
      s * 0.105,
    ).castShadow = false
    sph(
      eg,
      0.027,
      M(0x050505, { roughness: 0.2 }),
      0.268,
      0.045,
      s * 0.105,
      0.45,
      1.5,
      0.6,
    ).castShadow = false
  })
  return { g: h, eyes: eg }
}

function mkTail(
  parent: THREE.Object3D,
  pts: number[][],
  col: THREE.Material,
  tipCol?: THREE.Material,
) {
  const cv = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])))
  const tg = new THREE.Group()
  parent.add(tg)
  const m = new THREE.Mesh(new THREE.TubeGeometry(cv, 28, 0.07, 8, false), col)
  m.castShadow = true
  tg.add(m)
  const e = cv.getPoint(1)
  sph(tg, 0.07, tipCol ?? col, e.x, e.y, e.z)
  return tg
}

export interface Cat {
  g: THREE.Group
  head: THREE.Group
  eyes: THREE.Group
  tail: THREE.Group
  sy: number
}
export interface CatParts {
  cal: Cat
  gry: Cat
}

/** Gato calicó (en la silla), gris atigrado (sobre la torre) y gatito de juguete (sobre el monitor). */
export function buildCats(
  root: THREE.Object3D,
  chair: THREE.Object3D,
  tower: THREE.Object3D,
  toyAnchor: THREE.Object3D,
): CatParts {
  const WHITE = M(0xf6f3ee, { roughness: 0.95 }),
    PINK = M(0xe8a0a8, { roughness: 0.8 })
  const calG = grp(root, -5.0, FY + 0.03, 0.45, -1.2)
  sph(calG, 0.5, furMat(calicoTex(false)), 0, 0.3, 0, 1.2, 0.58, 0.82)
  const calH = mkHead(calG, 0.7, 0.34, 0, calicoTex(true), 1, WHITE, PINK)
  ;[-0.14, 0.14].forEach((z) => sph(calG, 0.12, WHITE, 0.78, 0.07, z, 1.3, 0.6, 0.9))
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.2, 0.03, 8, 22),
    M(0x7c3aed, { roughness: 0.6 }),
  )
  collar.position.set(0.5, 0.3, 0)
  collar.rotation.y = PI / 2
  collar.rotation.x = 0.15
  collar.castShadow = true
  calG.add(collar)
  sph(calG, 0.04, M(0x34d399, { metalness: 0.6, roughness: 0.3 }), 0.55, 0.12, 0)
  const calTail = mkTail(
    calG,
    [
      [-0.55, 0.15, 0],
      [-0.95, 0.08, 0.2],
      [-1.25, 0.07, 0.05],
      [-1.35, 0.1, -0.25],
    ],
    M(0xc96a1b, { roughness: 0.95 }),
    M(0x2a1d17, { roughness: 0.95 }),
  )
  const cal: Cat = { g: calG, head: calH.g, eyes: calH.eyes, tail: calTail, sy: 0.8 }
  chair.add(calG)
  calG.position.set(0, 1.62, 0.12)
  calG.rotation.y = -0.4
  calG.scale.setScalar(cal.sy)

  const gryG = grp(root, -3.85, FY + 0.03, 1.1, -1.85)
  sph(gryG, 0.5, furMat(grayTex(false)), -0.05, 0.62, 0, 0.55, 0.85, 0.5)
  ;[-1, 1].forEach((s) =>
    sph(gryG, 0.4, furMat(grayTex(false)), -0.14, 0.36, s * 0.3, 0.8, 0.7, 0.45),
  )
  ;[-0.13, 0.13].forEach((z) => {
    cyl(gryG, 0.06, 0.065, 0.62, WHITE, 0.2, 0.32, z)
    sph(gryG, 0.09, WHITE, 0.25, 0.05, z, 1.4, 0.6, 0.9)
  })
  const gryH = mkHead(gryG, 0.12, 1.28, 0, grayTex(true), 1.15, WHITE, PINK)
  const gryTail = mkTail(
    gryG,
    [
      [-0.5, 0.1, 0.05],
      [-0.9, 0.06, 0.35],
      [-1.25, 0.06, 0.2],
      [-1.35, 0.08, -0.15],
    ],
    M(0x6d7080, { roughness: 0.95 }),
    M(0x4b4d5c, { roughness: 0.95 }),
  )
  const gry: Cat = { g: gryG, head: gryH.g, eyes: gryH.eyes, tail: gryTail, sy: 1 }
  tower.add(gryG)
  gryG.position.set(0, 1.9, -0.1)
  gryG.rotation.y = -1.3
  gryG.scale.setScalar(0.72)

  // gatito de juguete sobre el monitor
  const toy = toyAnchor
  const toyO = M(0xf04a00, { roughness: 0.35, metalness: 0.05 }),
    toyD = M(0xb54500, { roughness: 0.4 })
  const toyC = M(0xffe8c8, { roughness: 0.4 }),
    toyK = M(0x111111, { roughness: 0.2 })
  sph(toy, 0.15, toyO, 0, 0.15, 0, 1, 1.1, 0.95)
  sph(toy, 0.118, toyO, 0, 0.37, 0.02, 1.1, 0.95, 1)
  ;[-1, 1].forEach((s) => {
    add(
      toy,
      new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.1, 4), toyO),
      s * 0.075,
      0.48,
      0.01,
    ).rotation.set(0, PI / 4, -s * 0.25)
    add(
      toy,
      new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.06, 4), M(0xffb4b4, { roughness: 0.5 })),
      s * 0.075,
      0.475,
      0.03,
    ).rotation.set(0, PI / 4, -s * 0.25)
    sph(toy, 0.014, toyK, s * 0.045, 0.385, 0.115)
    sph(toy, 0.036, toyC, s * 0.025, 0.335, 0.105, 1, 0.8, 0.8)
    sph(toy, 0.05, toyC, s * 0.06, 0.03, 0.1, 1, 0.6, 1.3)
    add(
      toy,
      new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.07, 0.012), toyD),
      s * 0.03,
      0.455,
      0.095,
    )
  })
  add(toy, new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.07, 0.012), toyD), 0, 0.46, 0.1)
  sph(toy, 0.016, M(0xff7a90, { roughness: 0.4 }), 0, 0.345, 0.125, 1.2, 0.8, 0.8)
  const ttail = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.024, 8, 22, PI * 1.15), toyO)
  ttail.rotation.set(0, PI / 2, PI * 0.35)
  ttail.position.set(0, 0.16, -0.13)
  ttail.castShadow = true
  toy.add(ttail)
  return { cal, gry }
}

export function animCats({ cal, gry }: CatParts, t: number) {
  cal.eyes.scale.y = t % 4.1 > 3.98 ? 0.12 : 1
  gry.eyes.scale.y = (t + 1.7) % 5.3 > 5.18 ? 0.12 : 1
  cal.g.scale.y = cal.sy * (1 + Math.sin(t * 1.7) * 0.02)
  cal.tail.rotation.y = Math.sin(t * 1.3) * 0.1
  cal.head.rotation.y = Math.sin(t * 0.4) * 0.12
  gry.head.rotation.y = Math.sin(t * 0.35 + 1) * 0.35
  gry.head.rotation.z = Math.sin(t * 0.5) * 0.05
  gry.tail.rotation.y = Math.sin(t * 1.1 + 0.5) * 0.12
}
