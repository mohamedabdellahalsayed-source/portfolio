import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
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
import { supabase } from './supabase'
import { SiteContext, useSection, asset } from './site'
import { useLanguage } from './context/useLanguage'
import fallback from './fallback.json'

const Admin = lazy(() => import('./pages/Admin'))

const components = {
  about: About, skills: Skills, projects: Projects, designs: Designs,
  certificates: Certificates, contact: Contact, footer: Footer,
}

function CustomSection({ id }) {
  const s = useSection(id)

  return (
    <section id={id} className="mx-auto max-w-4xl px-6 py-20 text-center text-white">
      <h2 className="mb-4 text-3xl font-bold">{s.title}</h2>
      <p className="mb-6 whitespace-pre-line text-gray-300">{s.text}</p>
      {s.image_url && <img src={asset(s.image_url)} alt={s.title} className="mx-auto mb-6 rounded-xl" />}
      {s.button_url && (
        <a href={s.button_url} target="_blank" rel="noopener noreferrer"
          className="inline-block rounded-lg bg-[#7F77DD] px-6 py-3 font-medium">
          {s.button_label || s.title}
        </a>
      )}
    </section>
  )
}

function colorProps(s) {
  const c = s?.colors || {}
  return {
    className: ['bg', 'text', 'accent'].filter((k) => c[k]).map((k) => `has-${k}`).join(' '),
    style: { '--bg': c.bg, '--text': c.text, '--accent': c.accent },
  }
}

function App() {
  const { language } = useLanguage()
  const [sections, setSections] = useState(fallback)
  const [showIntro, setShowIntro] = useState(true)
  const closeIntro = useCallback(() => setShowIntro(false), [])
  const [hash, setHash] = useState(window.location.hash)

  const isAdmin = hash === '#/admin'
  const page = hash.startsWith('#/all/') ? hash.slice(6) : null

  useEffect(() => {
    const onHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (page) window.scrollTo(0, 0)
    else if (hash.length > 1) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  useEffect(() => {
    if (isAdmin) return
    supabase.from('site_sections').select('*').order('position').then(({ data }) => {
      if (data?.length) setSections(data)
    })
  }, [isAdmin])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('revealed')),
      { threshold: 0 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [isAdmin, sections, page])

  if (isAdmin) return <Suspense fallback={null}><Admin /></Suspense>

  function renderSection(s) {
    const Section = components[s.key]

    return (
      <div key={s.key} {...colorProps(s)}>
        {s.key === 'hero' ? <Hero ready={!showIntro} />
          : Section ? <Section page={Boolean(page)} />
          : <CustomSection id={s.key} />}
      </div>
    )
  }

  const visible = sections.filter((s) => s.visible && s.key !== 'header')
  const pageSection = sections.find((s) => s.key === page)
  const footer = visible.find((s) => s.key === 'footer')

  return (
    <SiteContext.Provider value={sections}>
      <div className="relative min-h-screen" style={{ backgroundColor: '#1a0f35' }}>
        <div className="fixed inset-0 z-0 pointer-events-none">
          <TopoBackground dark={true} />
        </div>

        <div className="relative z-10">
          {showIntro && <Intro onDone={closeIntro} />}
          <div {...colorProps(sections.find((s) => s.key === 'header'))}>
            <Navbar key={page || 'home'} />
          </div>

          {pageSection ? (
            <>
              <main className="all-page min-h-screen pt-24">
                <div className="mx-auto max-w-6xl px-6 pt-4">
                  <a href={`#${page}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#7F77DD] px-6 py-3 font-bold text-white transition hover:bg-[#534AB7]">
                    <span aria-hidden="true">{language === 'ar' ? '→' : '←'}</span>
                    {language === 'ar' ? 'رجوع' : 'Back'}
                  </a>
                </div>
                {renderSection(pageSection)}
              </main>
              {footer && renderSection(footer)}
            </>
          ) : (
            visible.map(renderSection)
          )}

          <BackToTop />
          <WhatsAppButton />
        </div>
      </div>
    </SiteContext.Provider>
  )
}

export default App