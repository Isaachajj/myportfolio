import { Github, FolderGit2 } from 'lucide-react'
import SplitText from './SplitText'
import Tilt from './Tilt'
import { otherProjects } from '../data/projects'
import { useGsap, revealStandard } from '../lib/useGsap'
import './OtherProjects.css'

export default function OtherProjects() {
  const ref = useGsap((root) => revealStandard(root))
  return (
    <section id="lab" ref={ref} className="section lab" aria-labelledby="lab-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow" data-reveal>05 · Other projects &amp; interests</span>
          <SplitText as="h2" id="lab-title" data-words parts={['Experiments and ', { t: 'side projects', cls: 'grad-text' }]} />
          <p data-reveal>Software projects and ideas I&rsquo;m using to learn. They are labelled honestly, not every one is a deployed product.</p>
        </div>

        <ul className="lab__grid">
          {otherProjects.map((p, i) => (
            <li key={p.name} data-reveal>
              <Tilt className="lab-card" max={5}>
                <span className="lab-card__spot" aria-hidden="true" />
                <span className="lab-card__no" aria-hidden="true">0{i + 1}</span>
                <div className="lab-card__top">
                  <span className="lab-card__icon"><FolderGit2 size={20} /></span>
                  <span className="lab-card__status">{p.status}</span>
                </div>
                <h3>{p.name}</h3>
                <p className="lab-card__kind">{p.kind}</p>
                <p className="lab-card__desc">{p.description}</p>
                <ul className="lab-card__tags">
                  {p.tags.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
                {p.repo ? (
                  <a href={p.repo} target="_blank" rel="noopener noreferrer" className="lab-card__repo"><Github size={16} /> View repository</a>
                ) : (
                  <span className="lab-card__repo is-soon"><Github size={16} /> Repository link coming soon</span>
                )}
              </Tilt>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
