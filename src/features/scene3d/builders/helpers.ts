import * as THREE from 'three'

export const PI = Math.PI

/** Material estándar con los mismos valores por defecto del boceto. */
export function M(c: number, o: THREE.MeshStandardMaterialParameters = {}) {
  return new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, metalness: 0.1, ...o })
}

export function add<T extends THREE.Object3D>(
  parent: THREE.Object3D,
  obj: T,
  x = 0,
  y = 0,
  z = 0,
): T {
  obj.position.set(x, y, z)
  obj.castShadow = true
  obj.receiveShadow = true
  parent.add(obj)
  return obj
}

export const box = (
  p: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  mat: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
) => add(p, new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat), x, y, z)

export const cyl = (
  p: THREE.Object3D,
  rt: number,
  rb: number,
  h: number,
  mat: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
  seg = 28,
) => add(p, new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat), x, y, z)

export function sph(
  p: THREE.Object3D,
  r: number,
  mat: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
  sx = 1,
  sy = 1,
  sz = 1,
) {
  const m = add(p, new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), mat), x, y, z)
  m.scale.set(sx, sy, sz)
  return m
}

export function grp(parent: THREE.Object3D, x = 0, y = 0, z = 0, ry = 0) {
  const g = new THREE.Group()
  g.position.set(x, y, z)
  if (ry) g.rotation.y = ry
  parent.add(g)
  return g
}

export function emissive(
  color: number,
  intensity: number,
  extra: THREE.MeshStandardMaterialParameters = {},
) {
  return new THREE.MeshStandardMaterial({
    color: 0x000000,
    emissive: color,
    emissiveIntensity: intensity,
    ...extra,
  })
}

/** Generador pseudoaleatorio determinista (idéntico al del boceto). */
let seed = 7
export const resetSeed = () => {
  seed = 7
}
export function rnd() {
  seed = (seed * 16807) % 2147483647
  return (seed - 1) / 2147483646
}

export interface CanvasTex {
  c: HTMLCanvasElement
  x: CanvasRenderingContext2D
  t: THREE.CanvasTexture
  w: number
  h: number
}

export function canv(w: number, h: number): CanvasTex {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const x = c.getContext('2d')!
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return { c, x, t, w, h }
}

/** Rectángulo redondeado como trazado (path). */
export function rr(
  x: CanvasRenderingContext2D,
  a: number,
  b: number,
  w: number,
  h: number,
  r: number,
) {
  x.beginPath()
  x.moveTo(a + r, b)
  x.arcTo(a + w, b, a + w, b + h, r)
  x.arcTo(a + w, b + h, a, b + h, r)
  x.arcTo(a, b + h, a, b, r)
  x.arcTo(a, b, a + w, b, r)
  x.closePath()
}

/** Material de pantalla (sin iluminación). */
export function screenMat(tex: THREE.Texture) {
  const m = new THREE.MeshBasicMaterial({ map: tex })
  return m
}

export const FY = -2.6
