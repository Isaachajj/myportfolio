import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from './env'

gsap.registerPlugin(ScrollTrigger)

let lenis = null

/** Starts Lenis smooth scrolling (skipped for reduced motion) and wires it to ScrollTrigger. */
export function initSmoothScroll() {
  if (lenis || prefersReducedMotion()) return () => {}
  lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time) => lenis?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

export const lockScroll = () => {
  lenis?.stop()
  document.documentElement.classList.add('is-locked')
}
export const unlockScroll = () => {
  lenis?.start()
  document.documentElement.classList.remove('is-locked')
}

export function scrollToId(id) {
  const el = id === 'top' ? document.body : document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(id === 'top' ? 0 : el, { offset: id === 'top' ? 0 : -8, duration: 1.4 })
  else window.scrollTo({ top: id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY, behavior: 'auto' })
  history.replaceState(null, '', id === 'top' ? location.pathname : `#${id}`)
}

export const getLenis = () => lenis
