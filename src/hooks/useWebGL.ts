/** Detecta soporte WebGL y si conviene saltar el 3D (móvil muy limitado). */
export function supportsWebGL(): boolean {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export function prefersLite3D(): boolean {
  if (typeof navigator === 'undefined') return false
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
  return (mem !== undefined && mem <= 2) || navigator.hardwareConcurrency <= 2
}

export const canUse3D = () => supportsWebGL() && !prefersLite3D()
