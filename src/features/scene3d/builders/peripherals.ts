import * as THREE from 'three'
import { PI, M, box, cyl, sph, grp, canv, rr, screenMat, emissive } from './helpers'

export interface KeyboardParts {
  kbBaseMat: THREE.MeshStandardMaterial
  keys: THREE.InstancedMesh
  KEYS: [number, number][]
}

export function buildKeyboardAndMouse(root: THREE.Object3D): KeyboardParts {
  const kb = grp(root, -0.1, 0, 0.62)
  const kbBaseMat = new THREE.MeshStandardMaterial({
    color: 0x10131f,
    roughness: 0.4,
    metalness: 0.3,
    emissive: 0xff00ff,
    emissiveIntensity: 0.35,
  })
  box(kb, 2.36, 0.09, 0.84, kbBaseMat, 0, 0.06, 0)
  const keyGeo = new THREE.BoxGeometry(0.13, 0.06, 0.13)
  const keyMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.35,
    metalness: 0.1,
  })
  const KEYS: [number, number][] = []
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 14; c++) {
      if (r === 4 && c > 2 && c < 11) continue
      KEYS.push([r, c])
    }
  const keys = new THREE.InstancedMesh(keyGeo, keyMat, KEYS.length)
  keys.castShadow = true
  const dm = new THREE.Object3D(),
    col = new THREE.Color()
  KEYS.forEach((k, i) => {
    dm.position.set((k[1] - 6.5) * 0.158, 0.135, (k[0] - 2) * 0.145)
    dm.updateMatrix()
    keys.setMatrixAt(i, dm.matrix)
    keys.setColorAt(i, col.setHex(0x222a44))
  })
  kb.add(keys)
  const space = box(kb, 1.1, 0.06, 0.13, keyMat.clone(), 0, 0.135, 0.29)
  ;(space.material as THREE.MeshStandardMaterial).color.setHex(0x222a44)
  kb.rotation.x = -0.04

  const mouse = grp(root, 1.65, 0, 0.62, 0.15)
  sph(
    mouse,
    0.24,
    M(0x12141f, { roughness: 0.35, metalness: 0.3, emissive: 0x22d3ee, emissiveIntensity: 0.25 }),
    0,
    0.09,
    0,
    0.6,
    0.38,
    1,
  )
  box(mouse, 0.03, 0.04, 0.09, emissive(0x22d3ee, 2), 0, 0.19, -0.07)
  return { kbBaseMat, keys, KEYS }
}

export interface MugParts {
  steam: { s: THREE.Sprite; o: number }[]
}

export function buildMug(root: THREE.Object3D): MugParts {
  const mug = grp(root, 3.0, 0, 0.5)
  cyl(mug, 0.2, 0.17, 0.36, M(0xe8f1f2, { roughness: 0.3 }), 0, 0.18, 0)
  cyl(mug, 0.175, 0.175, 0.01, M(0x3b1d0e, { roughness: 0.2 }), 0, 0.35, 0)
  const hd = new THREE.Mesh(
    new THREE.TorusGeometry(0.11, 0.03, 8, 18, PI),
    M(0xe8f1f2, { roughness: 0.3 }),
  )
  hd.position.set(0.2, 0.19, 0)
  hd.rotation.z = -PI / 2
  hd.castShadow = true
  mug.add(hd)
  const t = canv(64, 64)
  const g = t.x.createRadialGradient(32, 32, 2, 32, 32, 30)
  g.addColorStop(0, 'rgba(255,255,255,.7)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  t.x.fillStyle = g
  t.x.fillRect(0, 0, 64, 64)
  t.t.needsUpdate = true
  const steam: MugParts['steam'] = []
  for (let i = 0; i < 6; i++) {
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: t.t, transparent: true, depthWrite: false, opacity: 0 }),
    )
    sp.scale.set(0.25, 0.25, 1)
    mug.add(sp)
    steam.push({ s: sp, o: i / 6 })
  }
  return { steam }
}

export function buildPhone(root: THREE.Object3D) {
  const phone = grp(root, 2.5, 0, 1.05, -0.35)
  box(phone, 0.36, 0.04, 0.72, M(0x0e1020, { roughness: 0.3, metalness: 0.6 }), 0, 0.02, 0)
  const phC = canv(256, 512)
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.66), screenMat(phC.t))
  scr.rotation.x = -PI / 2
  scr.position.set(0, 0.042, 0)
  phone.add(scr)
  const x = phC.x
  const g = x.createLinearGradient(0, 0, 0, 512)
  g.addColorStop(0, '#1b1049')
  g.addColorStop(1, '#0a2a44')
  x.fillStyle = g
  x.fillRect(0, 0, 256, 512)
  const now = new Date()
  const time =
    now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0')
  x.fillStyle = '#fff'
  x.font = '700 64px system-ui'
  x.textAlign = 'center'
  x.fillText(time, 128, 120)
  x.font = '16px system-ui'
  x.fillStyle = '#b8c4e0'
  x.fillText(
    now.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' }),
    128,
    150,
  )
  rr(x, 16, 230, 224, 86, 16)
  x.fillStyle = 'rgba(255,255,255,.12)'
  x.fill()
  x.fillStyle = '#22d3ee'
  x.font = '700 14px system-ui'
  x.textAlign = 'left'
  x.fillText('✉  NUEVO MENSAJE', 30, 258)
  x.fillStyle = '#fff'
  x.font = '16px system-ui'
  x.fillText('¿Hablamos de un proyecto?', 30, 288)
  rr(x, 16, 330, 224, 60, 16)
  x.fillStyle = 'rgba(255,255,255,.08)'
  x.fill()
  x.fillStyle = '#f472b6'
  x.font = '700 14px system-ui'
  x.fillText('◆ GITHUB', 30, 356)
  x.fillStyle = '#d0d8ee'
  x.font = '15px system-ui'
  x.fillText('Alguien vio tu portafolio', 30, 378)
  phC.t.needsUpdate = true
  return phone
}

export function buildNotebook(root: THREE.Object3D) {
  const nb = grp(root, -2.25, 0, 1.0, 0.3)
  box(nb, 0.78, 0.05, 1.02, M(0x6d28d9, { roughness: 0.7 }), 0, 0.025, 0)
  box(nb, 0.72, 0.05, 0.96, M(0xf1efe6, { roughness: 0.9 }), 0.02, 0.07, 0)
  box(nb, 0.78, 0.03, 1.02, M(0x5b21b6, { roughness: 0.7 }), 0, 0.115, 0)
  box(nb, 0.03, 0.05, 1.04, M(0x111111), 0.3, 0.1, 0)
  const nbC = canv(256, 320)
  const x = nbC.x
  x.fillStyle = '#5b21b6'
  x.fillRect(0, 0, 256, 320)
  x.fillStyle = '#22d3ee'
  x.font = '600 26px monospace'
  x.fillText('bitacora', 28, 100)
  x.fillText('.md', 28, 134)
  x.fillStyle = 'rgba(255,255,255,.5)'
  x.font = '16px monospace'
  x.fillText('# experiencia', 28, 260)
  nbC.t.needsUpdate = true
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(0.6, 0.76),
    new THREE.MeshBasicMaterial({ map: nbC.t }),
  )
  label.rotation.x = -PI / 2
  label.position.set(-0.02, 0.131, 0.02)
  nb.add(label)
  const pen = cyl(
    nb,
    0.018,
    0.018,
    0.7,
    M(0x22d3ee, { metalness: 0.6, roughness: 0.3 }),
    0.55,
    0.05,
    0.2,
  )
  pen.rotation.z = PI / 2
  pen.rotation.y = 0.4
  pen.position.set(0.62, 0.04, 0.1)
  return nb
}
