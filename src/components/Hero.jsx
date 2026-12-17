import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from 'lucide-react'
import portrait from '../assets/profile/portrait.webp'
import { profile, emailLink, whatsappLink } from '../data/profile'
import { canRun3D, hasFinePointer, prefersReducedMotion } from '../lib/env'
import { scrollToId } from '../lib/scroll'
import SplitText from './SplitText'
import Magnetic from './Magnetic'
import Tilt from './Tilt'
import './Hero.css'

const HeroScene = lazy(() => import('./HeroScene'))

const chips = [
  { t: '<React />', cls: 'a' },
  { t: 'Spring Boot', cls: 'b' },
  { t: 'Java', cls: 'c' },
  { t: 'PostgreSQL', cls: 'd' },
  { t: 'JavaScript', cls: 'e' },
  { t: 'Git', cls: 'f' },
]

export default function Hero({ ready }) {
  const root = useRef(null)
  const tl = useRef(null)
  const [show3D, setShow3D] = useState(false)

  const socials = [
    { label: 'GitHub', href: profile.github, icon: Github, external: true },
    profile.linkedin && { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin, external: true },
    { label: 'Email', href: emailLink('Hello from your portfolio') || '#contact', icon: Mail, internal: !emailLink('x') },
    { label: 'WhatsApp', href: whatsappLink('Hello Is hak, I found your portfolio.') || '#contact', icon: MessageCircle, external: !!profile.whatsapp, internal: !profile.whatsapp },
  ].filter(Boolean)

  // Build the (paused) intro timeline on mount so nothing flashes before the loader lifts.
  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const t = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } })
      gsap.set('.hero__status, .hero__role, .hero__tagline, .hero__cta > *, .hero__social li, .hero__scroll', { opacity: 0, y: 30 })
      gsap.set('.hero .sc', { yPercent: 115, rotate: 6 })
      gsap.set('.portrait__frame', { clipPath: 'inset(100% 0% 0% 0% round 28px)' })
      gsap.set('.portrait__img', { scale: 1.4 })
      gsap.set('.portrait__ring', { opacity: 0, scale: 0.8 })
      gsap.set('.float-chip', { opacity: 0, scale: 0.4 })
      gsap.set('.hero__bg', { opacity: 0 })

      t.to('.hero__bg', { opacity: 1, duration: 1.6 }, 0)
        .to('.portrait__frame', { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.6, ease: 'expo.inOut' }, 0.1)
        .to('.portrait__img', { scale: 1, duration: 2, ease: 'expo.out' }, 0.1)
        .to('.portrait__ring', { opacity: 1, scale: 1, duration: 1.6 }, 0.5)
        .to('.hero__status', { opacity: 1, y: 0, duration: 1 }, 0.3)
        .to('.hero .sc', { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.03 }, 0.4)
        .to('.hero__role', { opacity: 1, y: 0, duration: 1 }, 1.0)
        .to('.hero__tagline', { opacity: 1, y: 0, duration: 1 }, 1.15)
        .to('.hero__cta > *', { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, 1.3)
        .to('.hero__social li', { opacity: 1, y: 0, duration: 0.8, stagger: 0.07 }, 1.5)
        .to('.float-chip', { opacity: 1, scale: 1, duration: 1, ease: 'back.out(2)', stagger: 0.12 }, 1.3)
        .to('.hero__scroll', { opacity: 1, y: 0, duration: 1 }, 1.9)
      tl.current = t
    }, root)
    return () => ctx.revert()
  }, [])

  useEffect(() => { if (ready) tl.current?.play() }, [ready])

  // 3D scene only on capable devices; mount after intro starts so the first frames stay smooth.
  useEffect(() => {
    if (!ready) return
    const id = setTimeout(() => setShow3D(canRun3D()), 900)
    return () => clearTimeout(id)
  }, [ready])

  // pointer-driven spotlight (CSS variables, no re-render)
  useEffect(() => {
    const el = root.current
    if (!el || !hasFinePointer() || prefersReducedMotion()) return
    let raf = 0
    const move = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', `${e.clientX - r.left}px`)
        el.style.setProperty('--my', `${e.clientY - r.top}px`)
      })
    }
    el.addEventListener('pointermove', move)
    return () => { cancelAnimationFrame(raf); el.removeEventListener('pointermove', move) }
  }, [])

  const jump = (id) => (e) => { e.preventDefault(); scrollToId(id) }

  return (
    <section id="top" ref={root} className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__floor" />
        <div className="hero__glow hero__glow--a" />
        <div className="hero__glow hero__glow--b" />
        <div className="hero__spot" />
        <span className="hero__stars" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__status">
            <span className="hero__dot" /> Final-year student · Freelance developer · {profile.location}
          </p>

          <h1 id="hero-title" aria-label={profile.name}>
            <SplitText mode="chars" as="span" className="hero__line" parts="Is hak" />
            <SplitText mode="chars" as="span" className="hero__line" parts={['Haji ', { t: 'Juma.', cls: 'grad-text' }]} />
          </h1>

          <p className="hero__role">
            <strong>{profile.title}</strong>
            <i aria-hidden="true" />
            <span>BITAM Student · SUZA</span>
          </p>
          <p className="hero__tagline">&ldquo;{profile.tagline}&rdquo;</p>

          <div className="hero__cta">
            <Magnetic><a href="#projects" onClick={jump('projects')} className="btn btn-primary">Explore My Projects <ArrowDown size={18} /></a></Magnetic>
            <Magnetic><a href="#contact" onClick={jump('contact')} className="btn btn-ghost">Contact Me <ArrowUpRight size={18} /></a></Magnetic>
          </div>

          <ul className="hero__social" aria-label="Social links">
            {socials.map((s) => (
              <li key={s.label}>
                <Magnetic strength={0.5}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    title={s.label}
                    {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    {...(s.href === '#contact' ? { onClick: jump('contact') } : {})}
                  >
                    <s.icon size={19} />
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual">
          {show3D && (
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          )}
          <Tilt className="portrait" max={12}>
            <span className="portrait__ring" aria-hidden="true" />
            <div className="portrait__frame">
              <img className="portrait__img" src={portrait} alt={`Portrait of ${profile.name}`} width="663" height="786" fetchPriority="high" decoding="async" />
              <span className="portrait__shine" aria-hidden="true" />
              <div className="portrait__label">
                <span>{profile.name}</span>
                <small>BITAM · SUZA</small>
              </div>
            </div>
            {chips.map((c) => (
              <span key={c.t} className={`float-chip float-chip--${c.cls}`} aria-hidden="true"><b>{c.t}</b></span>
            ))}
          </Tilt>
        </div>
      </div>

      <a href="#about" onClick={jump('about')} className="hero__scroll" aria-label="Scroll to About section">
        <span aria-hidden="true"><i /></span> scroll
      </a>
    </section>
  )
}
