import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Stats from './components/Stats'
import Education from './components/Education'
import OtherProjects from './components/OtherProjects'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import { initSmoothScroll, scrollToId, unlockScroll } from './lib/scroll'

export default function App() {
  const [ready, setReady] = useState(false)
  const onDone = useCallback(() => {
    unlockScroll()
    setReady(true)
  }, [])

  useEffect(() => {
    const destroy = initSmoothScroll()
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    // images/fonts change layout height, so refresh trigger positions once everything settled
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    return () => {
      window.removeEventListener('load', refresh)
      destroy()
    }
  }, [])

  // deep links like /#projects
  useEffect(() => {
    if (!ready || !location.hash) return
    const id = location.hash.slice(1)
    const t = setTimeout(() => scrollToId(id), 400)
    return () => clearTimeout(t)
  }, [ready])

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Loader onDone={onDone} />
      <Cursor />
      <Navbar ready={ready} />
      <main id="main">
        <Hero ready={ready} />
        <About />
        <Skills />
        <Projects />
        <Stats />
        <Education />
        <OtherProjects />
        <Services />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
