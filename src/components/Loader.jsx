import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import portrait from '../assets/profile/portrait.webp'
import { profile } from '../data/profile'
import { prefersReducedMotion } from '../lib/env'
import { lockScroll } from '../lib/scroll'
import './Loader.css'

/** Cinematic intro: drawn monogram, real 0-100% progress (fonts + portrait), curtain-lift exit. */
export default function Loader({ onDone }) {
  const root = useRef(null)
  const count = useRef(null)
  const bar = useRef(null)
  const [gone, setGone] = useState(false)
  const doneRef = useRef(onDone)
  useEffect(() => { doneRef.current = onDone }, [onDone])

  useEffect(() => {
    if (prefersReducedMotion()) {
      doneRef.current()
      setGone(true)
      return
    }
    lockScroll()
    const el = root.current
    const p = { v: 0 }
    const paint = () => {
      const n = Math.round(p.v)
      count.current.textContent = String(n).padStart(3, '0')
      bar.current.style.transform = `scaleX(${p.v / 100})`
    }

    const ctx = gsap.context(() => {
      gsap.from('.loader__stroke', { strokeDashoffset: 1, duration: 1.6, ease: 'power2.inOut', stagger: 0.12 })
      gsap.from('.loader__meta > *', { y: 24, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.1, delay: 0.3 })
    }, el)

    let finished = false
    const exit = () => {
      if (finished) return
      finished = true
      gsap.timeline()
        .to('.loader__center', { scale: 0.92, opacity: 0, duration: 0.55, ease: 'power3.in' })
        .add(() => doneRef.current(), '-=0.1')
        .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut', onComplete: () => setGone(true) }, '<0.05')
    }

    gsap.to(p, { v: 88, duration: 1.7, ease: 'power2.out', onUpdate: paint })
    const img = new Image()
    img.src = portrait
    const assets = Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      img.decode?.().catch(() => {}) ?? Promise.resolve(),
      new Promise((r) => setTimeout(r, 1500)),
    ])
    const safety = setTimeout(exit, 5000)
    assets.then(() => {
      gsap.to(p, { v: 100, duration: 0.5, ease: 'power1.inOut', onUpdate: paint, onComplete: () => setTimeout(exit, 150) })
    })

    return () => {
      clearTimeout(safety)
      ctx.revert()
      gsap.killTweensOf(p)
    }
  }, [])

  if (gone) return null
  return (
    <div ref={root} className="loader" role="status" aria-label="Loading portfolio">
      <div className="loader__grid" aria-hidden="true" />
      <div className="loader__center">
        <svg className="loader__mark" viewBox="0 0 120 120" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <defs>
            <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#5b8cff" />
              <stop offset="1" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <path className="loader__stroke" pathLength="1" d="M60 6 L107 33 V87 L60 114 L13 87 V33 Z" />
          <path className="loader__stroke" pathLength="1" d="M36 40 V80" />
          <path className="loader__stroke" pathLength="1" d="M54 40 V80 M54 60 H84 M84 40 V80" />
        </svg>
        <div className="loader__meta">
          <strong>{profile.name}</strong>
          <span>{profile.title}</span>
        </div>
      </div>
      <div className="loader__foot" aria-hidden="true">
        <span className="loader__count" ref={count}>000</span>
        <span className="loader__pct">%</span>
        <div className="loader__track"><i ref={bar} /></div>
      </div>
    </div>
  )
}
