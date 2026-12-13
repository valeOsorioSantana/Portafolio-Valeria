import * as THREE from 'three'
import { PI, M, box, cyl, sph, grp, canv, emissive } from './helpers'
import { legM } from './desk'

function spineTex(title: string, col: string, acc: string, sub: string, mark: number) {
  const t = canv(96, 512),
    x = t.x
  x.fillStyle = col
  x.fillRect(0, 0, 96, 512)
  const g = x.createLinearGradient(0, 0, 96, 0)
  g.addColorStop(0, 'rgba(0,0,0,.4)')
  g.addColorStop(0.3, 'rgba(255,255,255,.1)')
  g.addColorStop(0.7, 'rgba(0,0,0,.05)')
  g.addColorStop(1, 'rgba(0,0,0,.4)')
  x.fillStyle = g
  x.fillRect(0, 0, 96, 512)
  x.fillStyle = acc
  x.fillRect(0, 26, 96, 4)
  x.fillRect(0, 36, 96, 2)
  x.fillRect(0, 474, 96, 4)
  x.fillRect(0, 484, 96, 2)
  x.save()
  x.translate(48, 250)
  x.rotate(PI / 2)
  x.textAlign = 'center'
  x.fillStyle = acc
  let fs = 44
  x.font = '700 ' + fs + 'px system-ui'
  while (x.measureText(title).width > 330 && fs > 16) {
    fs -= 2
    x.font = '700 ' + fs + 'px system-ui'
  }
  x.fillText(title, 0, fs * 0.12)
  x.font = '500 17px system-ui'
  x.globalAlpha = 0.8
  x.fillText(sub.toUpperCase(), 0, fs * 0.12 + 30)
  x.restore()
  x.fillStyle = acc
  x.globalAlpha = 0.9
  x.beginPath()
  if (mark === 0) x.arc(48, 450, 11, 0, 7)
  else if (mark === 1) {
    x.moveTo(48, 438)
    x.lineTo(60, 450)
    x.lineTo(48, 462)
    x.lineTo(36, 450)
  } else x.rect(38, 440, 20, 20)
  x.fill()
  x.globalAlpha = 1
  x.strokeStyle = 'rgba(255,255,255,.35)'
  x.lineWidth = 2
  x.strokeRect(10, 70, 76, 18)
  t.t.needsUpdate = true
  return t.t
}

const pageM = M(0xefe6cf, { roughness: 0.95 })
function mkBook(
  w: number,
  h: number,
  d: number,
  title: string,
  col: string,
  acc: string,
  sub: string,
  mark: number,
) {
  const g = new THREE.Group()
  const cm = M(parseInt(col.slice(1), 16), { roughness: 0.7 })
  box(g, w - 0.04, h - 0.035, d - 0.03, pageM, 0, h / 2, -0.005)
  box(g, w, h, 0.022, cm, 0, h / 2, d / 2 - 0.011)
  box(g, 0.022, h, d, cm, w / 2 - 0.011, h / 2, 0)
  box(g, 0.022, h, d, cm, -w / 2 + 0.011, h / 2, 0)
  box(g, w - 0.04, 0.014, 0.012, M(0xd8c9a0), 0, h - 0.012, -d / 2 + 0.012)
  const sp = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({ map: spineTex(title, col, acc, sub, mark), roughness: 0.65 }),
  )
  sp.position.set(0, h / 2, d / 2 + 0.002)
  sp.receiveShadow = true
  g.add(sp)
  return g
}

type BookDef = [string, string, string, number, number, string]
const BK: BookDef[] = [
  ['PYTHON', '#b91c1c', '#fde68a', 0.2, 0.9, 'Guía práctica'],
  ['JAVA', '#14532d', '#d1fae5', 0.23, 0.84, 'Spring Boot'],
  ['REST API', '#1e3a8a', '#bfdbfe', 0.16, 0.78, 'Diseño'],
  ['DOCKER', '#0e7490', '#cffafe', 0.18, 0.9, 'Contenedores'],
  ['GIT', '#9a3412', '#fed7aa', 0.14, 0.7, 'Control de versiones'],
  ['SQL', '#6d28d9', '#ddd6fe', 0.19, 0.86, 'Bases de datos'],
  ['ALGORITMOS', '#111827', '#fbbf24', 0.26, 0.94, 'Estructuras'],
  ['ARQUITECTURA', '#831843', '#fbcfe8', 0.2, 0.8, 'de Software'],
  ['TESTING', '#065f46', '#a7f3d0', 0.15, 0.74, 'Jest · pytest'],
  ['CI / CD', '#374151', '#fde047', 0.17, 0.82, 'Automatización'],
]
const STK: BookDef[] = [
  ['GUÍA DEV', '#c2410c', '#ffedd5', 0.1, 0.55, 'Manual'],
  ['NOTAS', '#1d4ed8', '#dbeafe', 0.12, 0.5, 'Apuntes'],
  ['REDES', '#15803d', '#dcfce7', 0.085, 0.52, 'TCP / IP'],
]

/** Estantería con libros (hotspot Habilidades), cactus y figura. */
export function buildShelf(root: THREE.Object3D) {
  const shelf = grp(root, -1.2, 3.5, -2.15)
  box(shelf, 4, 0.09, 0.55, M(0x6b4a2b, { roughness: 0.6 }), 0, 0, 0)
  box(shelf, 0.08, 0.25, 0.5, legM, -1.8, -0.17, 0)
  box(shelf, 0.08, 0.25, 0.5, legM, 1.8, -0.17, 0)
  const books = new THREE.Group()
  books.position.set(-1.8, 0.045, 0)
  shelf.add(books)
  let bx = 0
  BK.forEach((b, i) => {
    const bk = mkBook(b[3] * 0.9, b[4] * 0.9, 0.34, b[0], b[1], b[2], b[5], i % 3)
    bk.position.set(bx + b[3] * 0.45, 0, 0)
    bk.rotation.y = i % 4 === 2 ? 0.03 : 0
    books.add(bk)
    bx += b[3] * 0.9 + 0.012
  })
  const lean = mkBook(0.17, 0.72, 0.32, 'MICROSERV.', '#0f766e', '#99f6e4', 'Arquitectura', 1)
  lean.position.set(bx + 0.22, 0, 0)
  lean.rotation.z = -0.3
  books.add(lean)
  const steel = () => M(0x9aa6c8, { metalness: 0.8, roughness: 0.3 })
  box(books, 0.03, 0.42, 0.3, steel(), bx + 0.5, 0.21, 0)
  box(books, 0.2, 0.03, 0.3, steel(), bx + 0.4, 0.015, 0)
  let sy = 0
  STK.forEach((b, i) => {
    const bk = mkBook(b[3], b[4], 0.36, b[0], b[1], b[2], b[5], i)
    bk.rotation.z = PI / 2
    bk.rotation.x = 0
    bk.position.set(3.42 + b[4] / 2 + (i - 1) * 0.03, sy + b[3] / 2, 0)
    bk.rotation.y = (i - 1) * 0.08
    books.add(bk)
    sy += b[3] + 0.004
  })
  const green = () => M(0x2f9e63, { roughness: 0.8 })
  const cac = new THREE.Group()
  cac.position.set(0.78, 0.045, 0)
  shelf.add(cac)
  cyl(cac, 0.17, 0.13, 0.22, M(0xd97757, { roughness: 0.8 }), 0, 0.11, 0)
  cyl(cac, 0.09, 0.09, 0.5, green(), 0, 0.45, 0)
  const arm = cyl(cac, 0.045, 0.045, 0.25, green(), 0.14, 0.46, 0)
  arm.rotation.z = PI / 2
  cyl(cac, 0.045, 0.045, 0.2, green(), 0.25, 0.56, 0)
  const fig = new THREE.Group()
  fig.position.set(1.18, 0.045, 0)
  shelf.add(fig)
  cyl(fig, 0.2, 0.22, 0.06, legM, 0, 0.03, 0)
  sph(fig, 0.11, M(0xf8fafc, { roughness: 0.3 }), 0, 0.2, 0)
  box(fig, 0.12, 0.15, 0.1, M(0x22d3ee, { emissive: 0x22d3ee, emissiveIntensity: 0.5 }), 0, 0.37, 0)
  box(shelf, 3.9, 0.03, 0.03, emissive(0x22d3ee, 1.5), 0, -0.07, 0.27)
  return { shelf, books }
}
