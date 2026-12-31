import { useSection, useSections, asset } from '../site'
import { useState, useEffect } from 'react'
import { useLanguage } from '../context/useLanguage'


function Navbar() {
  const { language, setLanguage, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const contact = useSection('contact')
  const hero = useSection('hero')
  const header = useSection('header')
  const sections = useSections()
  const navLinks = sections.filter((s) => s.visible && s.nav_label).map((s) => ({
    label: (language === 'ar' && s.nav_label_ar) || s.nav_label,
    href: `#${s.key}`,
  }))

  const handleDownload = () => {
    const cvPath = asset(contact.cv_url)
    window.open(cvPath, '_blank')
    if (cvPath.startsWith('http')) return
    const link = document.createElement('a')
    link.href = cvPath
    link.download = 'Mohamed_Abdellah_CV.pdf'
    link.click()
    link.remove()
  }

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.slice(1))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [sections])

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 pt-3">
      <div className="max-w-4xl mx-auto bg-transparent/80 backdrop-blur-md border border-white/10 rounded-full px-4 sm:px-6 py-2 flex justify-between items-center">

        {/* Logo */}
        <a href="#" className="text-base font-bold text-white cursor-pointer whitespace-nowrap">
          {header.logo_first || hero.first_name} <span className="text-[#7F77DD]">{header.logo_last || hero.last_name}</span>
        </a>

        {/* Nav Links */}
        <ul className="hidden md:flex gap-6 text-gray-300 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1)
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`transition relative pb-1 ${
                    isActive
                      ? 'text-[#AFA9EC] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#7F77DD] after:rounded-full'
                      : 'hover:text-[#AFA9EC]'
                  }`}
                >
                  {t(link.label)}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Language Toggle */}
          <button
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-[#7F77DD] hover:text-[#AFA9EC]"
            aria-label={language === 'en' ? 'Switch to Arabic' : 'Switch to English'}
          >
            {language === 'en' ? 'العربية' : 'English'}
          </button>

          {/* CV Button */}
          <button
            onClick={handleDownload}
            className="hidden sm:inline-block bg-[#7F77DD] text-white px-6 py-2 rounded-full text-base font-bold hover:bg-[#534AB7] transition whitespace-nowrap"
          >
            {header.cv_label || 'CV'}
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white text-2xl w-10 h-10 flex items-center justify-center"
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-2 max-w-4xl mx-auto bg-transparent/95 backdrop-blur-md border border-white/10 rounded-2xl px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1)
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`transition ${
                  isActive ? 'text-[#AFA9EC] font-semibold' : 'text-gray-300 hover:text-[#AFA9EC]'
                }`}
              >
                {t(link.label)}
              </a>
            )
          })}
          <button
            onClick={() => { handleDownload(); setMenuOpen(false) }}
            className="bg-[#7F77DD] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#534AB7] transition mt-2"
          >
            {header.cv_label || 'CV'}
          </button>
        </div>
      )}
    </nav>
  )
}

export default Navbar



