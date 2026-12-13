import * as THREE from 'three'
import { PI, M, box, cyl, grp, canv, rnd, screenMat, emissive, FY, type CanvasTex } from './helpers'
import { legM } from './desk'

/** Cuadro "Sobre mí" con la foto real (hotspot) y neón <dev/>. */
export function buildFrame(root: THREE.Object3D, photoUrl: string) {
  const frame = grp(root, 4.5, 2.2, -3.2)
  box(frame, 1.7, 2.2, 0.08, M(0x0d1020, { roughness: 0.4, metalness: 0.4 }), 0, 0, 0)
  const avC = canv(512, 670)
  const draw = (img?: HTMLImageElement) => {
    const x = avC.x
    const g = x.createLinearGradient(0, 0, 512, 670)
    g.addColorStop(0, '#2b1170')
    g.addColorStop(1, '#0e6a86')
    x.fillStyle = g
    x.fillRect(0, 0, 512, 670)
    x.fillStyle = 'rgba(255,255,255,.08)'
    for (let i = 0; i < 14; i++) x.fillRect(0, i * 50, 512, 1)
    x.save()
    x.beginPath()
    x.arc(256, 260, 130, 0, 7)
    x.closePath()
    if (img) {
      x.clip()
      const s = Math.max(260 / img.width, 260 / img.height)
      const w = img.width * s,
        h = img.height * s
      x.drawImage(img, 256 - w / 2, 260 - 130 - (h - 260) * 0.05, w, h)
    } else {
      x.fillStyle = '#0a0f22'
      x.fill()
    }
    x.restore()
    x.beginPath()
    x.arc(256, 260, 130, 0, 7)
    x.strokeStyle = '#22d3ee'
    x.lineWidth = 6
    x.stroke()
    x.textAlign = 'center'
    x.font = '600 30px monospace'
    x.fillStyle = '#22d3ee'
    x.fillText('SOBRE MÍ', 256, 500)
    x.font = '20px monospace'
    x.fillStyle = '#d0d8ee'
    x.fillText('dev · backend · full stack', 256, 545)
    avC.t.needsUpdate = true
  }
  draw()
  const img = new Image()
  img.onload = () => draw(img)
  img.src = photoUrl
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2), screenMat(avC.t))
  plane.position.z = 0.05
  frame.add(plane)
  return frame
}

export function buildNeon(root: THREE.Object3D) {
  const neonC: CanvasTex = canv(512, 200)
  const draw = () => {
    const x = neonC.x
    x.clearRect(0, 0, 512, 200)
    x.font = '700 110px "JetBrains Mono",monospace'
    x.textAlign = 'center'
    x.textBaseline = 'middle'
    x.shadowColor = '#f472b6'
    x.shadowBlur = 40
    x.fillStyle = '#ffd1ec'
    x.fillText('<dev/>', 256, 100)
    x.shadowBlur = 18
    x.fillText('<dev/>', 256, 100)
    neonC.t.needsUpdate = true
  }
  draw()
  void document.fonts?.load('700 110px "JetBrains Mono"').then(draw)
  const neon = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 1.02),
    new THREE.MeshBasicMaterial({ map: neonC.t, transparent: true, depthWrite: false }),
  )
  neon.position.set(-4.5, 3.1, -3.2)
  root.add(neon)
  return neon
}

export function buildLampPlantChair(root: THREE.Object3D) {
  const fl = grp(root, -4.6, FY, -1.4)
  const poleM = M(0x9aa6c8, { metalness: 0.8, roughness: 0.3 })
  cyl(fl, 0.4, 0.45, 0.08, poleM, 0, 0.04, 0)
  cyl(fl, 0.04, 0.04, 4.4, poleM, 0, 2.2, 0)
  const shade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.6, 0.65, 28, 1, true),
    new THREE.MeshStandardMaterial({
      color: 0xffd9a8,
      emissive: 0xff9a3c,
      emissiveIntensity: 0.9,
      side: THREE.DoubleSide,
      roughness: 0.9,
    }),
  )
  shade.position.y = 4.5
  fl.add(shade)

  const plant = grp(root, 4.7, FY, -1.8)
  cyl(plant, 0.45, 0.34, 0.7, M(0xe8e1d4, { roughness: 0.8 }), 0, 0.35, 0)
  cyl(plant, 0.4, 0.4, 0.04, M(0x2a1a10, { roughness: 1 }), 0, 0.69, 0)
  // hojas suaves: dos segmentos elipsoidales redondeados, curvados hacia afuera
  const leafGeo = new THREE.SphereGeometry(1, 14, 10)
  const leafMats = [0x1f9d63, 0x2fbf71, 0x27ae68].map((c) => M(c, { roughness: 0.6 }))
  const N = 16
  for (let i = 0; i < N; i++) {
    const a = (i / N) * PI * 2 + rnd() * 0.3
    const ring = i % 2 // anillo interior más erguido, exterior más abierto
    const L1 = 0.75 + rnd() * 0.35 + (ring ? 0 : 0.2)
    const L2 = 0.55 + rnd() * 0.3
    const w = 0.15 + rnd() * 0.04
    const mat = leafMats[i % 3]
    const pivot = new THREE.Group()
    pivot.position.set(Math.sin(a) * 0.07, 0.7, Math.cos(a) * 0.07)
    pivot.rotation.order = 'YXZ'
    pivot.rotation.y = a
    pivot.rotation.x = (ring ? 0.55 : 0.25) + rnd() * 0.15
    const s1 = new THREE.Mesh(leafGeo, mat)
    s1.scale.set(w, L1 / 2, 0.04)
    s1.position.y = L1 / 2
    const bend = new THREE.Group()
    bend.position.y = L1 * 0.85
    bend.rotation.x = 0.55 + rnd() * 0.25
    const s2 = new THREE.Mesh(leafGeo, mat)
    s2.scale.set(w * 0.85, L2 / 2, 0.035)
    s2.position.y = L2 / 2
    s1.castShadow = s2.castShadow = true
    bend.add(s2)
    pivot.add(s1, bend)
    plant.add(pivot)
  }

  const chair = grp(root, 3.9, FY, 2.6, -0.7)
  box(chair, 1.5, 0.2, 1.4, M(0x14172b, { roughness: 0.6 }), 0, 1.5, 0)
  box(chair, 1.4, 2.2, 0.22, M(0x14172b, { roughness: 0.6 }), 0, 2.7, -0.65).rotation.x = -0.12
  box(chair, 0.2, 0.9, 0.05, emissive(0x8b5cf6, 1), 0, 2.9, -0.5).rotation.x = -0.12
  cyl(chair, 0.08, 0.08, 1.3, legM, 0, 0.8, 0)
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * PI * 2
    box(chair, 0.8, 0.07, 0.12, legM, Math.sin(a) * 0.4, 0.18, Math.cos(a) * 0.4).rotation.y = a
  }
  return { chair }
}
