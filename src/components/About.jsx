import { GraduationCap, Rocket, Sparkles } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import portrait from '../assets/profile/portrait.webp'
import { profile } from '../data/profile'
import { useGsap, revealStandard } from '../lib/useGsap'
import SplitText from './SplitText'
import Tilt from './Tilt'
import './About.css'

gsap.registerPlugin(ScrollTrigger)

const highlights = [
  { icon: GraduationCap, title: 'Final-year BITAM student', text: 'State University of Zanzibar (SUZA)' },
  { icon: Rocket, title: 'Real client delivery', text: 'Two paid tourism websites, designed, built and deployed' },
  { icon: Sparkles, title: 'Looking ahead', text: 'AI, machine learning and software engineering' },
]

const story = [
  'I\u2019m a Bachelor of Information Technology with Application Management (BITAM) student at The State University of Zanzibar, passionate about web development, software engineering, artificial intelligence, machine learning and digital transformation.',
  'I enjoy turning ideas into functional, modern and user-friendly digital products. I have already worked on real client projects, particularly tourism websites, and gained practical experience in designing, developing, deploying and connecting websites to custom domains.',
  'My long-term ambition is to grow into a highly skilled technology professional who builds innovative solutions to real-world problems.',
]

export default function About() {
  const ref = useGsap((root) => {
    revealStandard(root)
    // words light up as you read
    root.querySelectorAll('.story p').forEach((p) => {
      gsap.fromTo(p.querySelectorAll('.w'), { opacity: 0.16 }, {
        opacity: 1, ease: 'none', stagger: 0.12,
        scrollTrigger: { trigger: p, start: 'top 82%', end: 'bottom 58%', scrub: 0.6 },
      })
    })
    // depth: portrait drifts slower than the page
    gsap.fromTo(root.querySelector('.about__img'), { yPercent: -5, scale: 1.12 }, {
      yPercent: 5, scale: 1.12, ease: 'none',
      scrollTrigger: { trigger: root.querySelector('.about__photo'), start: 'top bottom', end: 'bottom top', scrub: true },
    })
    gsap.fromTo(root.querySelector('.about__photo'), { clipPath: 'inset(14% 14% 14% 14% round 36px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none',
      scrollTrigger: { trigger: root.querySelector('.about__photo'), start: 'top 92%', end: 'top 35%', scrub: true },
    })
    gsap.to(root.querySelector('.about__badge'), {
      rotate: 180, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
    })
  })

  return (
    <section id="about" ref={ref} className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__text">
          <span className="eyebrow" data-reveal>01 · About me</span>
          <SplitText
            as="h2" id="about-title" className="about__title" data-words
            parts={['A student developer who already ', { t: 'ships real work.', cls: 'grad-text' }]}
          />
          <div className="story">
            {story.map((para) => (
              <p key={para.slice(0, 18)}>
                {para.split(' ').map((w, i) => <span className="w" key={i}>{w} </span>)}
              </p>
            ))}
          </div>

          <ul className="about__list">
            {highlights.map((h) => (
              <li key={h.title} data-reveal className="card about__item">
                <span className="about__icon"><h.icon size={20} /></span>
                <div>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="about__side">
          <Tilt className="about__stage" max={7}>
            <div className="about__photo">
              <img className="about__img" src={portrait} alt={`${profile.name}, BITAM student and full stack developer`} width="663" height="786" loading="lazy" decoding="async" />
              <span className="about__glare" aria-hidden="true" />
            </div>
            <svg className="about__badge" viewBox="0 0 120 120" aria-hidden="true">
              <defs><path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
              <circle cx="60" cy="60" r="58" fill="rgba(6,10,20,.85)" stroke="rgba(91,140,255,.4)" />
              <text fontSize="9" fontFamily="JetBrains Mono Variable, monospace" letterSpacing="1.65" fill="#8fb0ff">
                <textPath href="#circ">BITAM · SUZA · ZANZIBAR · FULL STACK · </textPath>
              </text>
              <text x="60" y="66" textAnchor="middle" fontSize="18" fontWeight="700" fontFamily="Sora Variable, sans-serif" fill="#22d3ee">IH</text>
            </svg>

            <div className="code-card" aria-hidden="true">
              <div className="code-card__bar"><i /><i /><i /><span>developer.js</span></div>
              <pre>
<span className="c-k">const</span> <span className="c-v">developer</span> = {'{'}
{'\n  '}name: <span className="c-s">&quot;{profile.name}&quot;</span>,
{'\n  '}role: <span className="c-s">&quot;{profile.title}&quot;</span>,
{'\n  '}studying: <span className="c-s">&quot;BITAM @ SUZA&quot;</span>,
{'\n  '}status: <span className="c-s">&quot;Final-year student&quot;</span>,
{'\n  '}clientProjects: <span className="c-n">2</span>,
{'\n  '}based: <span className="c-s">&quot;{profile.location}&quot;</span>,
{'\n  '}openTo: [<span className="c-s">&quot;freelance&quot;</span>, <span className="c-s">&quot;internships&quot;</span>],
{'\n'}{'}'}
              </pre>
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  )
}
