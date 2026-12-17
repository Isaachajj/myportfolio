import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Atom, Github, Smartphone } from 'lucide-react'
import Icon from './Icon'
import Tilt from './Tilt'
import SplitText from './SplitText'
import { skillGroups, interests } from '../data/skills'
import { useGsap, revealStandard } from '../lib/useGsap'
import './Skills.css'

// Short visual marks for each documented technology (no proficiency claims, just identity).
const marks = {
  HTML5: 'H5', CSS3: 'C3', JavaScript: 'JS', Java: 'Ja', 'Spring Boot': 'SB', Python: 'Py',
  'REST API Development': '{ }', PostgreSQL: 'Pg', Firebase: 'Fb', Git: 'Git', 'Visual Studio Code': 'VS',
  Vercel: '▲', 'Linux / Kali Linux': 'Lx', npm: 'npm', Maven: 'Mvn',
}
const glyphIcons = { 'React.js': Atom, GitHub: Github, 'Responsive Web Design': Smartphone }

const all = skillGroups.flatMap((g) => g.items.map((name) => ({ name, group: g.title, icon: g.icon })))
const tabs = ['All', ...skillGroups.map((g) => g.title)]

export default function Skills() {
  const [tab, setTab] = useState('All')
  const list = tab === 'All' ? all : all.filter((t) => t.group === tab)
  const ref = useGsap((root) => revealStandard(root))
  const names = all.map((t) => t.name)

  return (
    <section id="skills" ref={ref} className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow" data-reveal>02 · Technical skills</span>
          <SplitText as="h2" id="skills-title" data-words parts={['The tools ', { t: 'I build with', cls: 'grad-text' }]} />
          <p data-reveal>Skills I use in practice and areas I&rsquo;m actively growing in. These are skills, not certifications.</p>
        </div>

        {/* how the groups connect */}
        <ol className="flow" data-reveal aria-label="How my skill groups fit together">
          {skillGroups.map((g, i) => (
            <li key={g.title}>
              <button className={`flow__node ${tab === g.title ? 'is-on' : ''}`} onClick={() => setTab(tab === g.title ? 'All' : g.title)} aria-pressed={tab === g.title}>
                <span className="flow__icon"><Icon name={g.icon} size={20} /></span>
                <span className="flow__text"><small>0{i + 1}</small><strong>{g.title}</strong></span>
              </button>
              {i < skillGroups.length - 1 && <span className="flow__link" aria-hidden="true"><i /></span>}
            </li>
          ))}
        </ol>

        <div className="skills__tabs" role="tablist" aria-label="Filter technologies" data-reveal>
          {tabs.map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} className={`skills__tab ${tab === t ? 'is-on' : ''}`} onClick={() => setTab(t)}>
              {tab === t && <motion.span layoutId="tabpill" className="skills__pill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
              <span>{t}</span>
            </button>
          ))}
        </div>

        <motion.ul layout className="tech-grid">
          <AnimatePresence mode="popLayout">
            {list.map((t) => {
              const G = glyphIcons[t.name]
              return (
                <motion.li
                  key={t.name}
                  layout
                  initial={{ opacity: 0, scale: 0.85, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Tilt className="tech" max={14}>
                    <span className="tech__glow" aria-hidden="true" />
                    <span className="tech__mark">{G ? <G size={26} /> : marks[t.name] || t.name.slice(0, 2)}</span>
                    <strong>{t.name}</strong>
                    <small>{t.group}</small>
                  </Tilt>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </motion.ul>

        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[...names, ...names].map((n, i) => <span key={i}>{n}<i /></span>)}
          </div>
        </div>

        <div className="interests" data-reveal>
          <div className="interests__label"><Icon name="Brain" size={18} /> Additional areas of interest</div>
          <ul>{interests.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
