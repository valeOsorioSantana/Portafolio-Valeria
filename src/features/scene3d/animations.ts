import * as THREE from 'three'
import type { SceneBundle } from './builders'
import { animCats } from './builders/cats'
import { drawMain } from './screens/mainScreen'
import { drawTerm } from './screens/terminalScreen'

const col = new THREE.Color()

export interface FrameOpts {
  hoverMon: number
}

/** Animaciones por frame (porte de la función loop del boceto). */
export function animateScene(
  b: SceneBundle,
  tm: number,
  dt: number,
  { hoverMon }: FrameOpts,
  lastScr: { v: number },
) {
  const { lights, tower, keyboard, mug, cats, effects, neon, monitors } = b.parts
  const PI = Math.PI

  tower.fans.forEach((f, i) => {
    f.g.rotation.z -= dt * (5 + i * 0.6)
    f.ring.emissive.setHSL((tm * 0.12 + i * 0.12) % 1, 1, 0.5)
  })
  ;(tower.towerSide.material as THREE.MeshStandardMaterial).emissive.setHSL(
    (tm * 0.12 + 0.5) % 1,
    1,
    0.45,
  )
  keyboard.kbBaseMat.emissive.setHSL((tm * 0.1) % 1, 1, 0.5)
  lights.rgbL.color.setHSL((tm * 0.1) % 1, 1, 0.5)
  keyboard.KEYS.forEach((kk, i) => {
    const hue = (tm * 0.1 + (kk[1] / 14) * 0.45 + kk[0] * 0.02) % 1
    const l = 0.09 + 0.07 * Math.sin(tm * 2 + kk[1] * 0.6 + kk[0] * 0.4)
    col.setHSL(hue, 0.85, l)
    keyboard.keys.setColorAt(i, col)
  })
  if (keyboard.keys.instanceColor) keyboard.keys.instanceColor.needsUpdate = true
  mug.steam.forEach((p) => {
    p.o = (p.o + dt * 0.25) % 1
    const u = p.o
    p.s.position.set(Math.sin(u * 7 + p.s.id) * 0.06, 0.4 + u * 0.7, 0)
    p.s.material.opacity = Math.sin(u * PI) * 0.4
    const s2 = 0.18 + u * 0.4
    p.s.scale.set(s2, s2, 1)
  })
  animCats(cats, tm)

  ;(neon.material as THREE.MeshBasicMaterial).opacity =
    0.92 + Math.sin(tm * 9) * 0.03 * (Math.sin(tm * 0.7) > 0.93 ? 6 : 1)
  lights.neonL.intensity = 1.1 + Math.sin(tm * 9) * 0.05
  lights.monL.intensity = 1.1 + Math.sin(tm * 5) * 0.06

  const pg = effects.dust.geometry.attributes.position as THREE.BufferAttribute
  const arr = pg.array as Float32Array
  for (let i = 0; i < arr.length / 3; i++) {
    arr[i * 3 + 1]! += dt * 0.12
    arr[i * 3]! += Math.sin(tm * 0.3 + i) * dt * 0.02
    if (arr[i * 3 + 1]! > 6) arr[i * 3 + 1] = -2
  }
  pg.needsUpdate = true

  const sh = effects.state
  if (tm > sh.next) {
    sh.next = tm + 7 + Math.random() * 7
    sh.t = tm
    sh.y = 1.8 + Math.random() * 3.2
    sh.x = 5.2
  }
  const k = (tm - sh.t) / 1.1
  const sm = effects.shoot.material as THREE.MeshBasicMaterial
  if (k >= 0 && k <= 1) {
    effects.shoot.position.set(sh.x - k * 7.5, sh.y - k * 1.9, -3.25)
    effects.shoot.rotation.z = Math.atan2(-1.9, -7.5)
    sm.opacity = Math.sin(k * PI)
  } else sm.opacity = 0

  // pantallas ~12 fps
  if (tm - lastScr.v > 0.08) {
    lastScr.v = tm
    drawMain(monitors.mainC, tm, hoverMon)
    drawTerm(monitors.termC, tm)
  }
}
