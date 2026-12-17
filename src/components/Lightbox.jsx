import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { lockScroll, unlockScroll } from '../lib/scroll'
import './Lightbox.css'

export default function Lightbox({ shots, index, onClose, onChange }) {
  const closeRef = useRef(null)
  const rootRef = useRef(null)
  const shot = shots[index]
  const prev = () => onChange((index - 1 + shots.length) % shots.length)
  const next = () => onChange((index + 1) % shots.length)

  useEffect(() => {
    const opener = document.activeElement
    closeRef.current?.focus()
    lockScroll()
    return () => { unlockScroll(); opener?.focus?.() }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'Tab') {
        const f = rootRef.current?.querySelectorAll('button')
        if (!f?.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  return (
    <motion.div
      ref={rootRef} className="lb" role="dialog" aria-modal="true" aria-label="Project screenshot viewer" onClick={onClose}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
      data-lenis-prevent
    >
      <button ref={closeRef} className="lb__btn lb__close" onClick={onClose} aria-label="Close viewer"><X size={22} /></button>
      <button className="lb__btn lb__prev" onClick={(e) => { e.stopPropagation(); prev() }} aria-label="Previous screenshot"><ChevronLeft size={24} /></button>
      <motion.figure key={shot.src} onClick={(e) => e.stopPropagation()} initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
        <img src={shot.src} alt={shot.alt} />
        <figcaption>{shot.label} <span>{index + 1} / {shots.length}</span></figcaption>
      </motion.figure>
      <button className="lb__btn lb__next" onClick={(e) => { e.stopPropagation(); next() }} aria-label="Next screenshot"><ChevronRight size={24} /></button>
    </motion.div>
  )
}
