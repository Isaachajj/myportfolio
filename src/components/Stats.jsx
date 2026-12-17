import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGsap } from '../lib/useGsap'
import './Stats.css'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: 2, label: 'Completed client website projects' },
  { value: 1200000, prefix: 'TSh', label: 'Combined project development value' },
  { value: 2, label: 'Tourism business websites' },
  { value: 1, label: 'Custom domain successfully connected' },
]
const fmt = (n) => Math.round(n).toLocaleString('en-US')

export default function Stats() {
  const ref = useGsap((root) => {
    const cells = root.querySelectorAll('.stat')
    gsap.from(cells, { opacity: 0, y: 50, duration: 1, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: root, start: 'top 80%', once: true } })
    root.querySelectorAll('[data-count]').forEach((el) => {
      const target = Number(el.dataset.count)
      const o = { v: 0 }
      el.textContent = '0'
      gsap.to(o, {
        v: target, duration: 2.2, ease: 'power3.out', onUpdate: () => { el.textContent = fmt(o.v) },
        scrollTrigger: { trigger: root, start: 'top 80%', once: true },
      })
    })
  })

  return (
    <section ref={ref} className="stats" aria-label="Portfolio statistics">
      <div className="container">
        <ul className="stats__grid">
          {stats.map((s) => (
            <li key={s.label} className="stat">
              <strong>{s.prefix && <em>{s.prefix}</em>}<span data-count={s.value}>{fmt(s.value)}</span></strong>
              <span className="stat__label">{s.label}</span>
            </li>
          ))}
        </ul>
        <p className="stats__note">
          Project value is the agreed website development fee (excluding domain costs). It is not a statement of profit or of money received.
        </p>
      </div>
    </section>
  )
}
