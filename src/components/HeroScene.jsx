import { useEffect, useRef } from 'react'
import {
  AdditiveBlending, BufferGeometry, Float32BufferAttribute, Group, IcosahedronGeometry, Mesh,
  MeshBasicMaterial, PerspectiveCamera, Points, PointsMaterial, Scene, TorusGeometry, WebGLRenderer,
} from 'three'

/**
 * Lightweight hero 3D: a wireframe core, two orbit rings and ~700 points.
 * Rendering pauses when off-screen or when the tab is hidden; DPR is capped at 1.5.
 */
export default function HeroScene() {
  const host = useRef(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    let renderer
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    el.appendChild(renderer.domElement)

    const scene = new Scene()
    const camera = new PerspectiveCamera(45, 1, 0.1, 50)
    camera.position.z = 11

    const core = new Group()
    scene.add(core)
    const outer = new Mesh(new IcosahedronGeometry(1.9, 1), new MeshBasicMaterial({ color: 0x2f6bff, wireframe: true, transparent: true, opacity: 0.32 }))
    const inner = new Mesh(new IcosahedronGeometry(1.05, 0), new MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.5 }))
    core.add(outer, inner)

    const ringMat = new MeshBasicMaterial({ color: 0x5b8cff, transparent: true, opacity: 0.45 })
    const ring1 = new Mesh(new TorusGeometry(3.0, 0.012, 6, 160), ringMat)
    const ring2 = new Mesh(new TorusGeometry(3.6, 0.01, 6, 160), new MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.3 }))
    ring1.rotation.x = 1.15
    ring2.rotation.set(0.5, 0.9, 0)
    scene.add(ring1, ring2)

    const N = 700
    const pos = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      const r = 3.2 + Math.random() * 3.2
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th)
      pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th)
      pos[i * 3 + 2] = r * Math.cos(ph)
    }
    const geo = new BufferGeometry()
    geo.setAttribute('position', new Float32BufferAttribute(pos, 3))
    const stars = new Points(geo, new PointsMaterial({ color: 0x8fb0ff, size: 0.035, transparent: true, opacity: 0.8, blending: AdditiveBlending, depthWrite: false }))
    scene.add(stars)

    const resize = () => {
      const w = el.clientWidth || 1
      const h = el.clientHeight || 1
      renderer.setSize(w, h, false)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    const onMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let visible = true
    let raf = 0
    let last = performance.now()
    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      mouse.x += (mouse.tx - mouse.x) * 0.05
      mouse.y += (mouse.ty - mouse.y) * 0.05
      core.rotation.y += dt * 0.18
      core.rotation.x += dt * 0.07
      inner.rotation.y -= dt * 0.4
      ring1.rotation.z += dt * 0.12
      ring2.rotation.z -= dt * 0.08
      stars.rotation.y += dt * 0.025
      scene.rotation.y = mouse.x * 0.35
      scene.rotation.x = mouse.y * 0.2
      renderer.render(scene, camera)
    }
    const start = () => { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop) } }
    const stop = () => { cancelAnimationFrame(raf); raf = 0 }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); else stop() })
    io.observe(el)
    const onVis = () => { if (document.hidden) stop(); else start() }
    document.addEventListener('visibilitychange', onVis)
    start()

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVis)
      scene.traverse((o) => { o.geometry?.dispose?.(); o.material?.dispose?.() })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={host} className="hero-scene" aria-hidden="true" />
}
