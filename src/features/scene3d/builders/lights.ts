import * as THREE from 'three'

export interface LightRig {
  monL: THREE.PointLight
  neonL: THREE.PointLight
  rgbL: THREE.PointLight
}

/** Luces idénticas al boceto. decay=1 reproduce el comportamiento de three r128. */
export function buildLights(root: THREE.Object3D): LightRig {
  root.add(new THREE.AmbientLight(0x2a3570, 0.45))
  const moon = new THREE.DirectionalLight(0x7f9fff, 0.5)
  moon.position.set(-6, 10, 7)
  moon.castShadow = true
  moon.shadow.mapSize.set(2048, 2048)
  const sc = moon.shadow.camera
  sc.left = -9
  sc.right = 9
  sc.top = 9
  sc.bottom = -9
  sc.near = 1
  sc.far = 30
  moon.shadow.bias = -0.0004
  root.add(moon)
  const point = (c: number, i: number, d: number, x: number, y: number, z: number) => {
    const l = new THREE.PointLight(c, i, d, 1)
    l.position.set(x, y, z)
    root.add(l)
    return l
  }
  const monL = point(0x22d3ee, 1.2, 10, 0, 1.9, 1.6)
  const neonL = point(0xf472b6, 1.1, 9, -4.3, 3.2, -2.3)
  point(0x8b5cf6, 1, 5.5, 2.5, 1.2, 0.9)
  point(0xffb066, 1.1, 10, -4.2, 1.6, -1.2)
  const rgbL = point(0xff00ff, 0.7, 3.2, 0, 0.5, 1.1)
  point(0xfff1dd, 0.55, 4, 0, 2.7, 0.5)
  return { monL, neonL, rgbL }
}
