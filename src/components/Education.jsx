import { GraduationCap, MapPin } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitText from './SplitText'
import { useGsap, revealStandard } from '../lib/useGsap'
import './Education.css'

gsap.registerPlugin(ScrollTrigger)

const milestones = [
  'Completed my first paid website development project',
  'Deployed a client website to production on Vercel',
  'Configured a custom domain and DNS records',
  'Completed a second paid tourism website project',
]

export default function Education() {
  const ref = useGsap((root) => {
    revealStandard(root)
    const track = root.querySelector('.tl')
    gsap.fromTo(root.querySelector('.tl__fill'), { scaleY: 0 }, {
      scaleY: 1, ease: 'none', transformOrigin: 'top',
      scrollTrigger: { trigger: track, start: 'top 70%', end: 'bottom 60%', scrub: 0.5 },
    })
    root.querySelectorAll('.tl__item').forEach((it) => {
      ScrollTrigger.create({ trigger: it, start: 'top 62%', toggleClass: { targets: it, className: 'is-on' } })
    })
  })

  return (
    <section id="education" ref={ref} className="section education" aria-labelledby="edu-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow" data-reveal>04 · Education</span>
          <SplitText as="h2" id="edu-title" data-words parts={['Learning in class, ', { t: 'building in the real world', cls: 'grad-text' }]} />
        </div>

        <ol className="tl">
          <li className="tl__line" aria-hidden="true"><i className="tl__fill" /></li>

          <li className="tl__item tl__item--edu">
            <span className="tl__node" aria-hidden="true"><GraduationCap size={18} /></span>
            <div className="card tl__card" data-reveal>
              <span className="status status--live"><i /> Final-year student</span>
              <h3>Bachelor of Information Technology with Application Management (BITAM)</h3>
              <p className="tl__inst">The State University of Zanzibar (SUZA)</p>
              <p className="tl__loc"><MapPin size={14} /> Zanzibar, Tanzania</p>
              <p className="tl__text">
                Studying information technology with a focus on the application of technology in organizational and
                business environments.
              </p>
            </div>
          </li>

          <li className="tl__group"><span>Professional milestones so far</span></li>

          {milestones.map((m, i) => (
            <li key={m} className="tl__item">
              <span className="tl__node tl__node--dot" aria-hidden="true">{i + 1}</span>
              <div className="card tl__card tl__card--mini" data-reveal><p>{m}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
