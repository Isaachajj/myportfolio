// Small environment helpers (safe to call during render on the client).

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const hasFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

function webglAvailable() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    return false
  }
}

/** True only when the device can comfortably run the 3D hero scene. */
export function canRun3D() {
  if (typeof window === 'undefined') return false
  if (prefersReducedMotion()) return false
  if (window.innerWidth < 820) return false
  if ((navigator.hardwareConcurrency || 4) < 4) return false
  if (navigator.connection?.saveData) return false
  return webglAvailable()
}
