import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Briefcase, CheckCircle2, Expand, Globe } from 'lucide-react'
import Lightbox from './Lightbox'
import Magnetic from './Magnetic'
import SplitText from './SplitText'
import Tilt from './Tilt'
import { clientProjects } from '../data/projects'
import { prefersReducedMotion } from '../lib/env'
import { useGsap, revealStandard } from '../lib/useGsap'
import './Projects.css'

gsap.registerPlugin(ScrollTrigger)

function ProjectCard({ p, i }) {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const [auto, setAuto] = useState(!prefersReducedMotion())
  const inView = useRef(false)
  const hover = useRef(false)
  const close = useCallback(() => setOpen(false), [])
  const shot = p.shots[active]

  const ref = useGsap((root) => {
    revealStandard(root)
    const stage = root.querySelector('.project__stageWrap')
    gsap.fromTo(stage, { rotateX: 18, scale: 0.88, y: 80, transformPerspective: 1200, transformOrigin: '50% 100%' }, {
      rotateX: 0, scale: 1, y: 0, ease: 'none',
      scrollTrigger: { trigger: stage, start: 'top 98%', end: 'top 38%', scrub: 0.8 },
    })
    gsap.fromTo(root.querySelector('.browser'), { clipPath: 'inset(16% 10% 16% 10% round 30px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 20px)', ease: 'none',
      scrollTrigger: { trigger: stage, start: 'top 98%', end: 'top 45%', scrub: 0.8 },
    })
    gsap.to(root.querySelector('.project__num'), {
      yPercent: -30, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
    })
    ScrollTrigger.create({
      trigger: stage, start: 'top 85%', end: 'bottom 15%',
      onToggle: (self) => { inView.current = self.isActive },
    })
  })

  // gentle auto-preview of the real screenshots while visible; stops once the visitor takes over
  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => {
      if (inView.current && !hover.current) setActive((a) => (a + 1) % p.shots.length)
    }, 4200)
    return () => clearInterval(id)
  }, [auto, p.shots.length])

  const pick = (idx) => { setAuto(false); setActive(idx) }

  return (
    <article ref={ref} className="project" style={{ '--accent': i === 0 ? '#22d3ee' : '#5b8cff' }} aria-labelledby={`${p.id}-title`}>
      <span className="project__num" aria-hidden="true">{p.index}</span>

      <header className="project__head">
        <div className="project__meta" data-reveal>
          <span className="project__index">{p.index}</span>
          <span className="project__industry"><Briefcase size={14} /> {p.industry}</span>
          <span className={`status status--${p.statusTone}`}><i /> {p.status}</span>
        </div>
        <SplitText as="h3" id={`${p.id}-title`} className="project__title" data-words parts={p.name} />
      </header>

      <div className="project__stageWrap">
        <Tilt className="project__stage" max={5} onPointerEnter={() => { hover.current = true }} onPointerLeave={() => { hover.current = false }}>
          <div className="browser">
            <div className="browser__bar">
              <span className="browser__dots"><i /><i /><i /></span>
              <a className="browser__url" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.domain}`}>
                <Globe size={13} /> {p.domain}
              </a>
              <span className="browser__label" aria-live="polite">{shot.label}</span>
            </div>
            <button className="browser__view" onClick={() => { setAuto(false); setOpen(true) }} aria-label={`Enlarge screenshot: ${shot.label}`} data-cursor="view" data-cursor-label="Enlarge">
              <AnimatePresence initial={false}>
                <motion.img
                  key={shot.src}
                  src={shot.src}
                  alt={shot.alt}
                  width="1600"
                  height="778"
                  loading={active === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  initial={{ clipPath: 'inset(0 0 0 100%)', scale: 1.08 }}
                  animate={{ clipPath: 'inset(0 0 0 0%)', scale: 1 }}
                  exit={{ opacity: 0.99, transition: { delay: 0.9, duration: 0 } }}
                  transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                />
              </AnimatePresence>
              <span className="browser__zoom"><Expand size={15} /> Enlarge</span>
              <span className="browser__glare" aria-hidden="true" />
            </button>
          </div>
        </Tilt>

        <ul className="thumbs" aria-label={`${p.short} screenshots`} data-lenis-prevent-wheel>
          {p.shots.map((s, idx) => (
            <li key={s.src}>
              <button className={`thumb ${idx === active ? 'is-active' : ''}`} onClick={() => pick(idx)} aria-label={s.label} aria-pressed={idx === active}>
                <img src={s.src} alt="" width="160" height="78" loading="lazy" decoding="async" />
                <span>{s.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="project__body">
        <div className="project__main" data-reveal>
          <p className="project__desc">{p.description}</p>
          <dl className="project__facts">
            <div><dt>Engagement</dt><dd>Paid client project</dd></div>
            <div><dt>Project value</dt><dd>{p.value}</dd></div>
          </dl>
          <ul className="project__tags" aria-label="Technologies">
            {p.tags.map((t) => <li key={t} className="chip">{t}</li>)}
          </ul>
          <Magnetic>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary project__live">
              Live Website <ArrowUpRight size={18} />
            </a>
          </Magnetic>
        </div>
        <div className="project__deliv" data-reveal>
          <h4>What I delivered</h4>
          <ul>
            {p.deliverables.map((d) => <li key={d}><CheckCircle2 size={16} /> {d}</li>)}
          </ul>
        </div>
      </div>

      <AnimatePresence>
        {open && <Lightbox shots={p.shots} index={active} onClose={close} onChange={setActive} />}
      </AnimatePresence>
    </article>
  )
}

export default function Projects() {
  const ref = useGsap((root) => revealStandard(root))
  return (
    <section id="projects" ref={ref} className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow" data-reveal>03 · Featured client work</span>
          <SplitText as="h2" id="projects-title" data-words parts={['Two real websites for ', { t: 'paying clients', cls: 'grad-text' }]} />
          <p data-reveal>Both are live tourism business websites, designed, developed and deployed by me. Every screenshot below is from the real site.</p>
        </div>

        <div className="projects__list">
          {clientProjects.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}
        </div>
      </div>
    </section>
  )
}
