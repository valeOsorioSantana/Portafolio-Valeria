import * as THREE from 'three'
import { resetSeed } from './helpers'
import { buildBackdrop } from './backdrop'
import { buildLights } from './lights'
import { buildDesk } from './desk'
import { buildMonitors } from './monitors'
import { buildKeyboardAndMouse, buildMug, buildPhone, buildNotebook } from './peripherals'
import { buildTower } from './tower'
import { buildHeadphones } from './headphones'
import { buildShelf } from './shelf'
import { buildFrame, buildNeon, buildLampPlantChair } from './decor'
import { buildCats } from './cats'
import { buildEffects } from './effects'
import type { HotspotId } from '../views'

export interface SceneBundle {
  root: THREE.Group
  hot: Record<HotspotId, THREE.Object3D>
  hotMeshes: THREE.Mesh[]
  parts: {
    lights: ReturnType<typeof buildLights>
    monitors: ReturnType<typeof buildMonitors>
    keyboard: ReturnType<typeof buildKeyboardAndMouse>
    mug: ReturnType<typeof buildMug>
    tower: ReturnType<typeof buildTower>
    cats: ReturnType<typeof buildCats>
    effects: ReturnType<typeof buildEffects>
    neon: THREE.Mesh
  }
  dispose: () => void
}

/** Construye toda la escena del escritorio (porte fiel del boceto). */
export function buildScene(photoUrl: string): SceneBundle {
  resetSeed()
  const root = new THREE.Group()
  const lights = buildLights(root)
  buildBackdrop(root)
  buildDesk(root)
  const monitors = buildMonitors(root)
  const keyboard = buildKeyboardAndMouse(root)
  const tower = buildTower(root)
  const mug = buildMug(root)
  const phone = buildPhone(root)
  const nb = buildNotebook(root)
  buildHeadphones(root)
  const { books } = buildShelf(root)
  const frame = buildFrame(root, photoUrl)
  const neon = buildNeon(root)
  const { chair } = buildLampPlantChair(root)
  const cats = buildCats(root, chair, tower.tower, monitors.toyAnchor)
  const effects = buildEffects(root)

  const hot: SceneBundle['hot'] = {
    monitor: monitors.mon,
    about: frame,
    tower: tower.tower,
    books,
    notebook: nb,
    phone,
  }
  const hotMeshes: THREE.Mesh[] = []
  ;(Object.keys(hot) as HotspotId[]).forEach((id) =>
    hot[id].traverse((o) => {
      const m = o as THREE.Mesh
      if (m.isMesh) {
        m.userData.hot = id
        hotMeshes.push(m)
      }
    }),
  )

  const dispose = () =>
    root.traverse((o) => {
      const m = o as THREE.Mesh
      m.geometry?.dispose()
      const mat = m.material as THREE.Material | THREE.Material[] | undefined
      ;(Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => {
        ;(x as THREE.MeshBasicMaterial).map?.dispose()
        x.dispose()
      })
    })

  return {
    root,
    hot,
    hotMeshes,
    parts: { lights, monitors, keyboard, mug, tower, cats, effects, neon },
    dispose,
  }
}
