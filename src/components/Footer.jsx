import { ArrowUp, Github, Linkedin, Mail, MessageCircle } from 'lucide-react'
import Magnetic from './Magnetic'
import { profile, emailLink, whatsappLink } from '../data/profile'
import { scrollToId } from '../lib/scroll'
import './Footer.css'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const go = (id) => (e) => { e.preventDefault(); scrollToId(id) }
  return (
    <footer className="footer">
      <p className="footer__mark" aria-hidden="true">ISHAK&nbsp;JUMA</p>
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">IH</span>
          <div>
            <strong>{profile.name}</strong>
            <p>{profile.title} · BITAM Student, SUZA</p>
          </div>
        </div>

        <nav className="footer__links" aria-label="Footer">
          <a href="#about" onClick={go('about')}>About</a>
          <a href="#projects" onClick={go('projects')}>Projects</a>
          <a href="#services" onClick={go('services')}>Services</a>
          <a href="#contact" onClick={go('contact')}>Contact</a>
        </nav>

        <ul className="footer__social" aria-label="Contact links">
          <li><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a></li>
          {profile.linkedin && <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a></li>}
          <li><a href={emailLink('Hello') || '#contact'} onClick={emailLink('x') ? undefined : go('contact')} aria-label="Email"><Mail size={18} /></a></li>
          <li><a href={whatsappLink('Hello Is hak') || '#contact'} {...(profile.whatsapp ? { target: '_blank', rel: 'noopener noreferrer' } : { onClick: go('contact') })} aria-label="WhatsApp"><MessageCircle size={18} /></a></li>
        </ul>

        <Magnetic><button className="footer__top" onClick={() => scrollToId('top')} aria-label="Back to top"><ArrowUp size={18} /> Back to top</button></Magnetic>
      </div>
      <div className="container footer__bar">
        <p>© {YEAR} {profile.name}. All rights reserved.</p>
        <p>Designed &amp; built with React · {profile.location}</p>
      </div>
    </footer>
  )
}
