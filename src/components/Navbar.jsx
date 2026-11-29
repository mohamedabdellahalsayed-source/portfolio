import { useEffect, useState } from 'react'
import { useLanguage } from '../context/useLanguage'

const base = import.meta.env.BASE_URL

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Designs', href: '#designs' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

function FlagUK({ className = '' }) {
  return (
    <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0l24 16M24 0L0 16" stroke="#fff" strokeWidth="3.2" />
      <path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.4" />
      <path d="M12 0v16M0 8h24" stroke="#fff" strokeWidth="5.4" />
      <path d="M12 0v16M0 8h24" stroke="#C8102E" strokeWidth="3.2" />
    </svg>
  )
}

function FlagEG({ className = '' }) {
  return (
    <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
      <rect width="24" height="5.33" fill="#CE1126" />
      <rect y="5.33" width="24" height="5.34" fill="#fff" />
      <rect y="10.67" width="24" height="5.33" fill="#000" />
      <path d="M12 6.6l.45 1.1.55-.9.55.9.45-1.1.4 1.75-.95.6h-1.8l-.95-.6z" fill="#C09300" />
    </svg>
  )
}

// يفتح الـ CV في تبويب جديد (معاينة) ويحمّله في نفس الوقت
function downloadCv() {
  const cvPath = `${base}Mohamed_Abdellah_CV.pdf`
  window.open(cvPath, '_blank')
  const link = document.createElement('a')
  link.href = cvPath
  link.download = 'Mohamed_Abdellah_CV.pdf'
  link.click()
  link.remove()
}

function Navbar() {
  const { language, setLanguage, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [scrolled, setScrolled] = useState(false)

  const isArabic = language === 'ar'

  // زرار واحد: بيعرض اللغة التانية (إنجليزي -> "العربية" / عربي -> "English")
  const target = isArabic
    ? { code: 'en', label: 'English', Flag: FlagUK, aria: 'Switch to English' }
    : { code: 'ar', label: 'العربية', Flag: FlagEG, aria: 'Switch to Arabic' }

  // تحديد السكشن النشط
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.slice(1))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  // ظل خفيف لما تنزل بالصفحة
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // قفل القايمة بزرار Escape
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b border-cream/15 bg-teal text-cream transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_10px_30px_rgb(0_0_0/30%)]' : ''
      }`}
    >
      <div className="shell flex h-[var(--nav-h)] items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3" aria-label="MO7AMED">
          <img
            src={`${base}logo-monogram.png`}
            alt="MO7AMED logo"
            width="52"
            height="52"
            className="h-11 w-11 rounded-full object-contain ring-1 ring-cream/30 sm:h-[52px] sm:w-[52px]"
          />
          <span className="hidden font-display text-sm font-bold uppercase tracking-[0.32em] sm:block rtl:tracking-normal">
            MO7AMED
          </span>
        </a>

        <ul className="hidden items-center gap-8 text-sm font-medium lg:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1)
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative py-2 transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  {t(link.label)}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-center rounded-full bg-cream transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          {/* زرار اللغة (واحد بس) */}
          <button
            type="button"
            onClick={() => setLanguage(target.code)}
            lang={target.code}
            aria-label={target.aria}
            className="flex items-center gap-2 rounded-full border border-cream/30 px-3.5 py-1.5 text-xs font-semibold text-cream transition duration-200 hover:border-cream hover:bg-cream/10"
          >
            <target.Flag className="h-3.5 w-5 rounded-[2px] ring-1 ring-cream/30" />
            <span>{target.label}</span>
          </button>

          <button
            type="button"
            onClick={downloadCv}
            className="hidden rounded-full bg-cream px-5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-teal transition duration-200 hover:-translate-y-0.5 hover:bg-cream/90 sm:inline-flex rtl:tracking-normal"
          >
            CV
          </button>

          {/* هامبرغر متحرك: 3 خطوط بتتحول لـ X */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-cream/10 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span className="relative block h-5 w-6" aria-hidden="true">
              <span
                className={`absolute left-0 h-0.5 w-6 rounded bg-cream transition-all duration-300 ${
                  menuOpen ? 'top-[9px] rotate-45' : 'top-[3px]'
                }`}
              />
              <span
                className={`absolute left-0 top-[9px] h-0.5 w-6 rounded bg-cream transition-all duration-300 ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-6 rounded bg-cream transition-all duration-300 ${
                  menuOpen ? 'top-[9px] -rotate-45' : 'top-[15px]'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* قايمة الموبايل بحركة نزول/طلوع ناعمة */}
      <div
        id="mobile-menu"
        className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out lg:hidden ${
          menuOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-cream/15 bg-teal">
            <div className="shell flex flex-col py-5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1)
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`border-b border-cream/15 py-3 text-sm font-medium transition-opacity ${
                      isActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    {t(link.label)}
                  </a>
                )
              })}
              <button
                type="button"
                onClick={() => {
                  downloadCv()
                  setMenuOpen(false)
                }}
                className="mt-5 rounded-full bg-cream px-5 py-2.5 text-center text-sm font-bold text-teal"
              >
                {t('Download CV')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar