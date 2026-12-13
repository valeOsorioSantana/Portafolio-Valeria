import * as THREE from 'three'
import { PI, M, box, grp, canv, rnd, FY } from './helpers'

function spaceTexture(): THREE.Texture {
  const t = canv(1400, 1000)
  const x = t.x
  let i: number
  const g = x.createLinearGradient(0, 0, 0, 1000)
  g.addColorStop(0, '#03041a')
  g.addColorStop(0.5, '#0a0a2e')
  g.addColorStop(1, '#1d0c40')
  x.fillStyle = g
  x.fillRect(0, 0, 1400, 1000)
  x.globalCompositeOperation = 'lighter'
  const NC = ['139,92,246', '34,211,238', '244,114,182', '99,102,241']
  for (i = 0; i < 22; i++) {
    const cx = rnd() * 1400,
      cy = rnd() * 900,
      r = 180 + rnd() * 330,
      cc = NC[i % 4]!
    const gg = x.createRadialGradient(cx, cy, 0, cx, cy, r)
    gg.addColorStop(0, 'rgba(' + cc + ',' + (0.16 + rnd() * 0.12) + ')')
    gg.addColorStop(1, 'rgba(' + cc + ',0)')
    x.fillStyle = gg
    x.fillRect(cx - r, cy - r, r * 2, r * 2)
  }
  // Vía Láctea
  x.save()
  x.translate(700, 480)
  x.rotate(-0.5)
  const mb = x.createLinearGradient(0, -170, 0, 170)
  mb.addColorStop(0, 'rgba(180,190,255,0)')
  mb.addColorStop(0.5, 'rgba(200,200,255,.16)')
  mb.addColorStop(1, 'rgba(180,190,255,0)')
  x.fillStyle = mb
  x.fillRect(-1100, -170, 2200, 340)
  for (i = 0; i < 2600; i++) {
    const gx = (rnd() + rnd() + rnd() - 1.5) * 1.5,
      gy = (rnd() + rnd() + rnd() - 1.5) * 210
    x.fillStyle = 'rgba(255,255,255,' + (0.15 + rnd() * 0.5) + ')'
    x.fillRect(gx * 700, gy, 1.3, 1.3)
  }
  x.restore()
  // galaxia espiral
  x.save()
  x.translate(480, 250)
  x.rotate(-0.5)
  x.scale(1, 0.42)
  for (i = 0; i < 1800; i++) {
    const a2 = rnd() * 12,
      rad = a2 * 10 + rnd() * 9,
      arm = (i % 2) * PI
    x.fillStyle =
      'rgba(' + (rnd() < 0.5 ? '200,210,255' : '255,200,230') + ',' + (0.25 + rnd() * 0.5) + ')'
    x.fillRect(Math.cos(a2 + arm) * rad, Math.sin(a2 + arm) * rad, 1.6, 1.6)
  }
  const gc = x.createRadialGradient(0, 0, 0, 0, 0, 50)
  gc.addColorStop(0, 'rgba(255,240,220,.9)')
  gc.addColorStop(1, 'rgba(255,240,220,0)')
  x.fillStyle = gc
  x.fillRect(-60, -60, 120, 120)
  x.restore()
  x.globalCompositeOperation = 'source-over'
  // estrellas
  for (i = 0; i < 900; i++) {
    const sx = rnd() * 1400,
      sy = rnd() * 1000,
      big = rnd() < 0.06,
      al = 0.35 + rnd() * 0.65
    x.fillStyle = 'rgba(255,255,255,' + al + ')'
    x.fillRect(sx, sy, big ? 2.4 : 1.3, big ? 2.4 : 1.3)
    if (big) {
      x.fillStyle = 'rgba(180,220,255,.35)'
      x.fillRect(sx - 7, sy + 0.6, 16, 1)
      x.fillRect(sx + 0.6, sy - 7, 1, 16)
    }
  }
  // luna
  const mg = x.createRadialGradient(250, 160, 4, 260, 170, 44)
  mg.addColorStop(0, '#f1f5ff')
  mg.addColorStop(1, '#9aa4c8')
  x.fillStyle = mg
  x.beginPath()
  x.arc(260, 170, 40, 0, 7)
  x.fill()
  x.fillStyle = 'rgba(110,120,150,.5)'
  ;[
    [245, 155, 9],
    [275, 180, 12],
    [262, 150, 5],
    [248, 190, 6],
  ].forEach((c) => {
    x.beginPath()
    x.arc(c[0]!, c[1]!, c[2]!, 0, 7)
    x.fill()
  })
  // planeta con anillos
  const px = 1110,
    py = 360,
    pr = 135
  const ring = (front: boolean) => {
    x.save()
    x.translate(px, py)
    x.rotate(-0.32)
    ;(
      [
        [250, 64, 'rgba(255,210,160,.55)', 16],
        [285, 73, 'rgba(200,170,255,.4)', 9],
        [222, 56, 'rgba(255,240,220,.35)', 6],
      ] as const
    ).forEach((r) => {
      x.beginPath()
      x.ellipse(0, 0, r[0], r[1], 0, front ? 0 : PI, front ? PI : PI * 2)
      x.strokeStyle = r[2]
      x.lineWidth = r[3]
      x.stroke()
    })
    x.restore()
  }
  const halo = x.createRadialGradient(px, py, pr, px, py, pr * 2.2)
  halo.addColorStop(0, 'rgba(255,150,90,.22)')
  halo.addColorStop(1, 'rgba(255,150,90,0)')
  x.fillStyle = halo
  x.fillRect(px - pr * 2.3, py - pr * 2.3, pr * 4.6, pr * 4.6)
  ring(false)
  const pg = x.createRadialGradient(px - 45, py - 50, 10, px, py, pr)
  pg.addColorStop(0, '#ffd7a0')
  pg.addColorStop(0.45, '#f0894a')
  pg.addColorStop(0.8, '#a8396b')
  pg.addColorStop(1, '#3b1458')
  x.fillStyle = pg
  x.beginPath()
  x.arc(px, py, pr, 0, 7)
  x.fill()
  x.save()
  x.beginPath()
  x.arc(px, py, pr, 0, 7)
  x.clip()
  x.rotate(-0.32)
  for (i = -5; i <= 5; i++) {
    x.fillStyle = 'rgba(' + (i % 2 ? '120,40,90' : '255,200,140') + ',.16)'
    x.fillRect(px - pr - 40, py + i * 22 - 8, pr * 2 + 80, 12)
  }
  const sh = x.createRadialGradient(px + 70, py + 60, 30, px + 70, py + 60, pr * 1.5)
  sh.addColorStop(0, 'rgba(10,5,30,0)')
  sh.addColorStop(1, 'rgba(10,5,30,.65)')
  x.setTransform(1, 0, 0, 1, 0, 0)
  x.fillStyle = sh
  x.fillRect(px - pr, py - pr, pr * 2, pr * 2)
  x.restore()
  ring(true)
  // bordes difuminados: la opacidad baja suavemente hacia los 4 lados (se funde con el cielo)
  const img = x.getImageData(0, 0, 1400, 1000)
  const sm = (v: number) => {
    const k = Math.min(1, Math.max(0, v))
    return k * k * (3 - 2 * k)
  }
  for (let py = 0; py < 1000; py++) {
    const fy = Math.min(sm(py / 260), sm((999 - py) / 260))
    for (let px = 0; px < 1400; px++) {
      const f = Math.min(fy, sm(px / 320), sm((1399 - px) / 320))
      img.data[(py * 1400 + px) * 4 + 3] = Math.round(255 * f)
    }
  }
  x.putImageData(img, 0, 0)
  t.t.needsUpdate = true
  return t.t
}

/** Cielo lejano: degradado oscuro con estrellas (continúa el panel espacial). */
function farSkyTexture(): THREE.Texture {
  // degradado vertical liso: sin costuras ni píxeles visibles al ampliarse
  const t = canv(4, 256)
  const x = t.x
  const g = x.createLinearGradient(0, 0, 0, 256)
  g.addColorStop(0, '#04051c')
  g.addColorStop(0.45, '#080a22')
  g.addColorStop(0.5, '#070b1c')
  g.addColorStop(1, '#070b1c')
  x.fillStyle = g
  x.fillRect(0, 0, 4, 256)
  t.t.needsUpdate = true
  return t.t
}

/** Estrellas como puntos redondos nítidos repartidos por la bóveda. */
function farStars(): THREE.Points {
  const sp = canv(32, 32)
  const g = sp.x.createRadialGradient(16, 16, 0, 16, 16, 16)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.35, 'rgba(255,255,255,.8)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  sp.x.fillStyle = g
  sp.x.fillRect(0, 0, 32, 32)
  sp.t.needsUpdate = true
  const N = 700
  const pos = new Float32Array(N * 3)
  for (let i = 0; i < N; i++) {
    const th = rnd() * PI * 2
    const y = -0.05 + rnd() * 1.05 // sobre el horizonte
    const rr = Math.sqrt(1 - y * y) * 62
    pos[i * 3] = Math.cos(th) * rr
    pos[i * 3 + 1] = y * 62
    pos[i * 3 + 2] = Math.sin(th) * rr
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  return new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      map: sp.t,
      size: 3,
      sizeAttenuation: false,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      fog: false,
    }),
  )
}

export interface BackdropParts {
  grid: THREE.GridHelper
}

/** Suelo, cuadrícula, fondo espacial, listones de pared y alfombra. */
export function buildBackdrop(root: THREE.Object3D): BackdropParts {
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(220, 220),
    M(0x0b1024, { roughness: 0.35, metalness: 0.35 }),
  )
  floor.rotation.x = -PI / 2
  floor.position.y = FY
  floor.receiveShadow = true
  root.add(floor)
  const grid = new THREE.GridHelper(40, 80, 0x2a4a8f, 0x16254f)
  grid.position.y = FY + 0.01
  const gm = grid.material as THREE.LineBasicMaterial
  gm.transparent = true
  gm.opacity = 0.22
  root.add(grid)

  // cielo lejano: domo estrellado sin bordes que rodea toda la escena
  const far = new THREE.Mesh(
    new THREE.SphereGeometry(70, 32, 20),
    new THREE.MeshBasicMaterial({ map: farSkyTexture(), side: THREE.BackSide, fog: false }),
  )
  root.add(far)
  root.add(farStars())

  // panel espacial principal, más grande y con bordes difuminados que se funden con el cielo
  const wallMat = new THREE.MeshBasicMaterial({
    map: spaceTexture(),
    transparent: true,
  })
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(22, 15.7), wallMat)
  wall.position.set(0, 2.4, -3.3)
  root.add(wall)

  const wood = M(0x2b2540, { roughness: 0.8 })
  const slats = grp(root, 0, 0, -2.4)
  for (let i = -6; i <= 6; i++) {
    const sl = box(slats, 0.3, 8, 0.12, wood, i * 0.53, 1.4, 0)
    sl.material = M(0x181530 + (i & 1 ? 0x030202 : 0), { roughness: 0.8 })
  }
  box(slats, 6.9, 0.12, 0.16, wood, 0, -1.4, 0.02)
  box(slats, 6.9, 0.12, 0.16, wood, 0, 4.8, 0.02)

  const rug = grp(root, 0, FY + 0.011, 1.4)
  box(rug, 8.2, 0.02, 5, M(0x1b1546, { roughness: 1 }), 0, 0, 0)
  box(rug, 7.4, 0.03, 4.2, M(0x2a1f66, { roughness: 1 }), 0, 0.002, 0)
  box(rug, 6.6, 0.035, 3.4, M(0x1b1546, { roughness: 1 }), 0, 0.004, 0)
  return { grid }
}
