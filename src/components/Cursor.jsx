import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { hasFinePointer, prefersReducedMotion } from '../lib/env'
import './Cursor.css'

const INTERACTIVE = '[data-cursor], a, button, summary, label, [role="button"]'

/** Custom cursor with context-aware states: default, link, view (project media), text (inputs). */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useEffect(() => {
    if (hasFinePointer() && !prefersReducedMotion()) setEnabled(true)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('has-cursor')
    const d = dot.current
    const r = ring.current
    gsap.set([d, r], { xPercent: -50, yPercent: -50 })
    const dx = gsap.quickTo(d, 'x', { duration: 0.08, ease: 'none' })
    const dy = gsap.quickTo(d, 'y', { duration: 0.08, ease: 'none' })
    const rx = gsap.quickTo(r, 'x', { duration: 0.5, ease: 'power3.out' })
    const ry = gsap.quickTo(r, 'y', { duration: 0.5, ease: 'power3.out' })

    const setState = (s, text = '') => {
      r.dataset.state = s
      label.current.textContent = text
    }
    const onMove = (e) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY)
      root.classList.add('cursor-live')
    }
    const onOver = (e) => {
      const t = e.target.closest?.('input, textarea, select')
      if (t) return setState('text')
      const el = e.target.closest?.(INTERACTIVE)
      if (!el) return setState('idle')
      const kind = el.dataset.cursor
      if (kind === 'view') return setState('view', el.dataset.cursorLabel || 'View')
      if (kind === 'hide') return setState('idle')
      setState('link')
    }
    const onDown = () => r.classList.add('is-down')
    const onUp = () => r.classList.remove('is-down')
    const onLeave = () => root.classList.remove('cursor-live')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      root.classList.remove('has-cursor', 'cursor-live')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div className="cursor" aria-hidden="true">
      <div ref={ring} className="cursor__ring" data-state="idle"><span ref={label} /></div>
      <div ref={dot} className="cursor__dot" />
    </div>
  )
}
