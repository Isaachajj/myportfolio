import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Magnetic from './Magnetic'
import { scrollToId } from '../lib/scroll'
import { profile } from '../data/profile'
import './Navbar.css'

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ ready }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const listRef = useRef(null)
  const [pill, setPill] = useState({ x: 0, w: 0, on: false })
  const barRef = useRef(null)

  // scroll progress + compact state (no React re-render per frame except one boolean)
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const h = document.documentElement.scrollHeight - window.innerHeight
      const p = h > 0 ? window.scrollY / h : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`
      setScrolled(window.scrollY > 40)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // active-section tracking
  useEffect(() => {
    const ids = [...links.map((l) => l.id), 'lab', 'top']
    const els = ids.map((i) => document.getElementById(i)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return
        const id = e.target.id
        setActive(id === 'top' ? '' : id === 'lab' ? 'projects' : id)
      }),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // sliding indicator
  useLayoutEffect(() => {
    const measure = () => {
      const a = listRef.current?.querySelector(`[data-id="${active}"]`)
      if (!a) return setPill((p) => ({ ...p, on: false }))
      setPill({ x: a.offsetLeft, w: a.offsetWidth, on: true })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [active])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.documentElement.classList.add('menu-open')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('menu-open')
    }
  }, [open])

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    // wait a beat so the overlay can close before scrolling
    setTimeout(() => scrollToId(id), open ? 250 : 0)
  }

  return (
    <>
      <div className="progress" aria-hidden="true"><i ref={barRef} /></div>
      <motion.header
        className={`nav ${scrolled ? 'is-scrolled' : ''}`}
        initial={{ y: -90, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
      >
        <a href="#top" className="nav__logo" onClick={go('top')} aria-label={`${profile.name}, back to top`}>
          <span>IH</span>
        </a>

        <nav className="nav__pill" aria-label="Primary">
          <ul ref={listRef}>
            <li className="nav__indicator" aria-hidden="true" style={{ transform: `translateX(${pill.x}px)`, width: pill.w, opacity: pill.on ? 1 : 0 }} />
            {links.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} data-id={l.id} onClick={go(l.id)} className={active === l.id ? 'is-active' : ''} aria-current={active === l.id ? 'true' : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__right">
          <Magnetic strength={0.3}>
            <a href="#contact" onClick={go('contact')} className="nav__cta">Hire me <ArrowUpRight size={16} /></a>
          </Magnetic>
          <button className="nav__burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul>
              {links.map((l, i) => (
                <motion.li key={l.id} initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.22 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                  <a href={`#${l.id}`} onClick={go(l.id)}>
                    <small>0{i + 1}</small> {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="menu__foot">{profile.title} · {profile.location}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
