import { ArrowUpRight } from 'lucide-react'
import Icon from './Icon'
import Magnetic from './Magnetic'
import SplitText from './SplitText'
import Tilt from './Tilt'
import { services } from '../data/skills'
import { scrollToId } from '../lib/scroll'
import { useGsap, revealStandard } from '../lib/useGsap'
import './Services.css'

export default function Services() {
  const ref = useGsap((root) => revealStandard(root))
  return (
    <section id="services" ref={ref} className="section services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow" data-reveal>06 · Services</span>
          <SplitText as="h2" id="services-title" data-words parts={['How I can help ', { t: 'your business', cls: 'grad-text' }]} />
          <p data-reveal>From first design to going live on your own domain, I can take care of the whole website journey.</p>
        </div>

        <ul className="services__grid">
          {services.map((s, i) => (
            <li key={s.title} data-reveal>
              <Tilt className="service" max={10}>
                <span className="service__spot" aria-hidden="true" />
                <span className="service__no">{String(i + 1).padStart(2, '0')}</span>
                <span className="service__icon"><Icon name={s.icon} size={24} /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="service__bar" aria-hidden="true" />
              </Tilt>
            </li>
          ))}
        </ul>

        <div className="services__cta" data-reveal>
          <div>
            <h3>Have a website in mind?</h3>
            <p>Tell me about your business and let&rsquo;s plan something that works.</p>
          </div>
          <Magnetic>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToId('contact') }} className="btn btn-primary">Contact Me <ArrowUpRight size={18} /></a>
          </Magnetic>
        </div>
      </div>
    </section>
  )
}
