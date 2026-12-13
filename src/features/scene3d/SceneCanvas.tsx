import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { useAppStore } from '@/store/useAppStore'
import { SceneContents } from './SceneContents'
import type { SceneController } from './SceneController'

/** Canvas WebGL. Se detiene mientras el sitio cubre la escena. */
export function SceneCanvas({
  controller,
  onEnter,
}: {
  controller: SceneController
  onEnter: (section: string) => void
}) {
  const mode = useAppStore((s) => s.mode)
  return (
    <Canvas
      className="!fixed inset-0"
      legacy
      shadows
      dpr={[1, 2]}
      frameloop={mode === 'site' ? 'never' : 'always'}
      camera={{ fov: 38, near: 0.1, far: 90 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 0.85
        gl.shadowMap.type = THREE.PCFSoftShadowMap
        ;(gl as THREE.WebGLRenderer & { useLegacyLights: boolean }).useLegacyLights = true
      }}
    >
      <SceneContents controller={controller} onEnter={onEnter} />
    </Canvas>
  )
}
