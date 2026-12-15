import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { useAppStore } from '@/store/useAppStore'
import { siteConfig } from '@/config/site'
import { buildScene } from './builders'
import { animateScene } from './animations'
import { HOME, HOTSPOTS } from './views'
import type { SceneController } from './SceneController'

const BG_3D = 0x070b1c
const tmp = new THREE.Vector3()

interface Props {
  controller: SceneController
  onEnter: (section: string) => void
}

/** Monta la escena construida, anima, calcula hover/pines y mueve la cámara. */
export function SceneContents({ controller: c, onEnter }: Props) {
  const { scene, camera, gl, size } = useThree()
  const bundle = useMemo(() => buildScene(siteConfig.photoUrl), [])
  const state = useRef({
    tm: 0,
    hoverMon: 0,
    last: { v: 0 },
    scale: Object.fromEntries(HOTSPOTS.map((h) => [h.id, 1])) as Record<string, number>,
  })

  // fondo y niebla
  useEffect(() => {
    scene.background = new THREE.Color(BG_3D)
    scene.fog = new THREE.Fog(BG_3D, 16, 34)
    return () => {
      scene.background = null
      scene.fog = null
    }
  }, [scene])

  useEffect(() => () => bundle.dispose(), [bundle])

  // interacción: arrastre, zoom, hover y clic sobre hotspots
  useEffect(() => {
    const el = gl.domElement
    const ray = new THREE.Raycaster()
    const ndc = new THREE.Vector2()
    let moved = 0,
      lx = 0,
      ly = 0
    const setNdc = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
    }
    const pick = () => {
      ray.setFromCamera(ndc, camera)
      const hit = ray.intersectObjects(bundle.hotMeshes, false)
      return hit.length ? (hit[0]!.object.userData.hot as (typeof HOTSPOTS)[number]['id']) : null
    }
    const desk = () => useAppStore.getState().mode === 'desk'
    // Pellizco (zoom con dos dedos). Se sigue en `window` para que funcione aunque un dedo caiga
    // sobre un pin del HUD, que está encima del canvas y se queda con el toque.
    const touches = new Map<number, { x: number; y: number }>()
    let pinchDist = 0
    const fingerDist = () => {
      const [a, b] = [...touches.values()]
      return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0
    }
    const touchDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch' || !desk()) return
      touches.set(e.pointerId, { x: e.clientX, y: e.clientY })
      if (touches.size === 2) {
        // empieza el pellizco: se cancela la rotación y lo que siga no cuenta como clic
        c.dragging = false
        moved = 1e3
        pinchDist = fingerDist()
      }
    }
    const touchMove = (e: PointerEvent) => {
      if (!touches.has(e.pointerId)) return
      touches.set(e.pointerId, { x: e.clientX, y: e.clientY })
      if (touches.size >= 2 && desk()) {
        const d = fingerDist()
        if (pinchDist > 0 && d > 0) c.pinch(d / pinchDist)
        pinchDist = d
      }
    }
    const touchEnd = (e: PointerEvent) => {
      if (!touches.delete(e.pointerId)) return
      pinchDist = 0
      // al soltar un dedo del pellizco, el otro no debe orbitar ni abrir nada al levantarse
      if (touches.size === 1) moved = 1e3
    }
    const down = (e: PointerEvent) => {
      if (!desk() || touches.size >= 2) return
      c.dragging = true
      moved = 0
      lx = e.clientX
      ly = e.clientY
      el.setPointerCapture(e.pointerId)
    }
    const move = (e: PointerEvent) => {
      setNdc(e)
      c.tpx = ndc.x
      c.tpy = ndc.y
      if (touches.size >= 2) return // pellizco en curso: lo gestiona touchMove
      if (c.dragging && desk()) {
        const dx = e.clientX - lx,
          dy = e.clientY - ly
        moved += Math.abs(dx) + Math.abs(dy)
        lx = e.clientX
        ly = e.clientY
        if (moved > 6) {
          el.style.cursor = 'grabbing'
          c.drag(dx, dy)
        }
        return
      }
      if (desk()) {
        c.hovered = pick()
        el.style.cursor = c.hovered ? 'pointer' : 'grab'
      }
    }
    const up = (e: PointerEvent) => {
      const wasDrag = moved > 6
      c.dragging = false
      el.style.cursor = 'grab'
      if (!desk()) return
      setNdc(e)
      if (!wasDrag) {
        const h = pick()
        if (h) c.openHotspot(h, onEnter)
      }
    }
    const wheel = (e: WheelEvent) => {
      if (!desk()) return
      e.preventDefault()
      c.zoom(e.deltaY)
    }
    el.style.touchAction = 'none'
    el.style.cursor = 'grab'
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    window.addEventListener('pointerdown', touchDown, true)
    window.addEventListener('pointermove', touchMove, true)
    window.addEventListener('pointerup', touchEnd, true)
    window.addEventListener('pointercancel', touchEnd, true)
    el.addEventListener('wheel', wheel, { passive: false })
    return () => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      window.removeEventListener('pointerdown', touchDown, true)
      window.removeEventListener('pointermove', touchMove, true)
      window.removeEventListener('pointerup', touchEnd, true)
      window.removeEventListener('pointercancel', touchEnd, true)
      el.removeEventListener('wheel', wheel)
    }
  }, [gl, camera, bundle, c, onEnter])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const st = state.current
    st.tm += dt
    const mode = useAppStore.getState().mode

    // cámara orbital con parallax
    c.px += (c.tpx - c.px) * 0.05
    c.py += (c.tpy - c.py) * 0.05
    const par = mode === 'desk' && !c.dragging
    const aspect = size.width / size.height
    // en pantallas verticales se aleja para encuadrar, pero con tope: más allá se vería el borde del escenario
    const fit = Math.max(1, 1.25 / aspect)
    const { s } = c
    // en pantallas verticales no dejar alejar más allá del borde del escenario
    if (fit > 1 && mode === 'desk' && s.r > HOME.r * 1.05) s.r = HOME.r * 1.05
    const th = s.th + (par ? c.px * 0.07 + Math.sin(st.tm * 0.3) * 0.015 : 0)
    const ph = s.ph + (par ? -c.py * 0.03 : 0)
    // los planos cercanos (monitor, objetos) se encuadran completos; solo se limita la lejanía
    const r = Math.min(s.r * fit, HOME.r * 2)
    // la niebla se aleja con la cámara: en pantallas verticales ésta retrocede mucho
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.near = 16 * (r / s.r)
      scene.fog.far = 34 * (r / s.r)
    }
    camera.position.set(
      s.x + r * Math.sin(ph) * Math.sin(th),
      s.y + r * Math.cos(ph),
      s.z + r * Math.sin(ph) * Math.cos(th),
    )
    camera.lookAt(s.x, s.y, s.z)
    // la proyección de los pines debe usar la cámara de ESTE fotograma (si no, van un cuadro atrasados y tiemblan)
    camera.updateMatrixWorld()

    // hover: escala de hotspots y brillo de la pantalla
    st.hoverMon += ((c.hovered === 'monitor' ? 1 : 0) - st.hoverMon) * 0.12
    HOTSPOTS.forEach((h) => {
      const on = c.hovered === h.id || c.pinHover === h.id
      const cur = st.scale[h.id]!
      const next = cur + ((on ? h.sc : 1) - cur) * 0.15
      st.scale[h.id] = next
      bundle.hot[h.id].scale.setScalar(next)
      c.pins.get(h.id)?.toggleAttribute('data-hv', on)
    })

    animateScene(bundle, st.tm, dt, { hoverMon: st.hoverMon }, st.last)

    // pines DOM proyectados
    if (mode === 'desk' || mode === 'moving') {
      HOTSPOTS.forEach((h) => {
        const pin = c.pins.get(h.id)
        if (!pin) return
        tmp.set(...h.anchor).project(camera)
        const vis = tmp.z < 1 && Math.abs(tmp.x) < 1.05 && Math.abs(tmp.y) < 1.05
        pin.style.display = vis ? 'flex' : 'none'
        pin.style.transform = `translate3d(${(tmp.x * 0.5 + 0.5) * size.width - 14}px,${(-tmp.y * 0.5 + 0.5) * size.height - 14}px,0)`
      })
    }
  })

  return <primitive object={bundle.root} />
}
