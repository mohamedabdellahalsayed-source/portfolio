import { useCallback, useEffect, useState } from 'react'
import Intro from './components/Intro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Designs from './components/Designs'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import WhatsAppButton from './components/WhatsAppButton'
import TopoBackground from './components/TopoBackground'
import Admin from './pages/Admin'

function App() {
  const [showIntro, setShowIntro] = useState(true)
  const closeIntro = useCallback(() => setShowIntro(false), [])
  const [isAdmin, setIsAdmin] = useState(window.location.hash === '#/admin')

  useEffect(() => {
    const handleHashChange = () => {
      setIsAdmin(window.location.hash === '#/admin')
    }

    window.addEventListener('hashchange', handleHashChange)

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
          }
        })
      },
      { threshold: 0.15 }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [isAdmin])

  if (isAdmin) {
    return <Admin />
  }

  return (
    <div className="relative min-h-screen" style={{ backgroundColor: '#1a0f35' }}>
      {/* خلفية متحركة لكل الموقع */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <TopoBackground dark={true} />
      </div>

      {/* المحتوى فوق الخلفية */}
      <div className="relative z-10">
        {showIntro && <Intro onDone={closeIntro} />}
        <Navbar />
        <Hero ready={!showIntro} />
        <About />
        <Skills />
        <Projects />
        <Designs />
        <Certificates />
        <Contact />
        <Footer />
        <BackToTop />
        <WhatsAppButton />
      </div>
    </div>
  )
}

export default App