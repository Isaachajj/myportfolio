import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from './env'

gsap.registerPlugin(ScrollTrigger)

/**
 * Runs `fn(root, gsap)` inside a scoped gsap.context. Skipped entirely for reduced motion,
 * so content simply stays visible in its final state.
 */
export function useGsap(fn, deps = []) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !ref.current) return
    const ctx = gsap.context(() => fn(ref.current, gsap), ref)
    return () => ctx.revert()
    // eslint-disable-next-line
  }, deps)
  return ref
}

/**
 * Standard scroll reveals for a section:
 *  [data-reveal]        fade + rise, batched with a stagger
 *  [data-words]         word-mask headline reveal (SplitText component output)
 */
export function revealStandard(root) {
  const items = root.querySelectorAll('[data-reveal]')
  if (items.length) {
    gsap.set(items, { opacity: 0, y: 46 })
    ScrollTrigger.batch(items, {
      start: 'top 90%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { opacity: 1, y: 0, duration: 1.05, ease: 'expo.out', stagger: 0.09, overwrite: true }),
    })
  }
  root.querySelectorAll('[data-words]').forEach((h) => {
    const units = h.querySelectorAll('.sc')
    gsap.set(units, { yPercent: 112, rotate: 4 })
    ScrollTrigger.create({
      trigger: h,
      start: 'top 88%',
      once: true,
      onEnter: () => gsap.to(units, { yPercent: 0, rotate: 0, duration: 1.1, ease: 'expo.out', stagger: 0.045 }),
    })
  })
}
