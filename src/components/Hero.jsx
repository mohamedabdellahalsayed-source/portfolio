import { useState } from 'react'
import { flushSync } from 'react-dom'
import HeroPhoto from './HeroPhoto'
import TopoBackground from './TopoBackground'
import { useLanguage } from '../context/useLanguage'

function Hero({ ready }) {
  const { t, language } = useLanguage()
  const [dark, setDark] = useState(true)

  function toggleTheme(e) {
    if (!document.startViewTransition) return setDark(!dark)
    const { clientX: x, clientY: y } = e
    const transition = document.startViewTransition(() => flushSync(() => setDark(!dark)))
    transition.ready.then(() => {
      const radius = Math.hypot(window.innerWidth, window.innerHeight)
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 800, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
      )
    })
  }

  const nameStyle = 'text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight'
  const textColor = dark ? 'text-white' : 'text-[#121019]'

  return (
    <section className="relative overflow-hidden min-h-screen flex flex-col items-center justify-end text-center px-6 pt-24 bg-[#1a0f35]">
      <TopoBackground dark={dark} />

      <style>{`
        ::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
      `}</style>

      <button
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className={`absolute top-28 right-6 z-10 w-12 h-12 rounded-full text-xl cursor-pointer ${dark ? 'bg-white/10 text-white' : 'bg-[#121019] text-white'}`}
      >
        {dark ? '☾' : '☀'}
      </button>

      <h1 className="relative w-full max-w-7xl grid items-end lg:grid-cols-[1fr_auto_1fr] gap-x-2">
        <span className={`${nameStyle} ${textColor} lg:self-center lg:text-right transition-all duration-1000 delay-300 ease-out ${ready ? 'translate-x-0 opacity-100' : '-translate-x-[60vw] opacity-0'}`}>{language === 'ar' ? 'محمد' : 'Mohamed'}</span>
        <span className="order-first lg:order-none w-72 md:w-96 lg:w-[420px] mx-auto">
          <HeroPhoto ready={ready} />
        </span>
        <span className={`${nameStyle} ${textColor} lg:self-center lg:text-left transition-all duration-1000 delay-300 ease-out ${ready ? 'translate-x-0 opacity-100' : 'translate-x-[60vw] opacity-0'}`}>{language === 'ar' ? 'عبداللاه' : 'Abdellah'}</span>
      </h1>

      <div className="relative w-full py-6">
        <p className={`text-lg ${dark ? 'text-[#d5d0ea]' : 'text-[#55525f]'} max-w-xl mx-auto mb-5`}>
          {t('Frontend Developer & Graphic Designer. I design eye-catching visuals and turn them into clean, interactive websites with React and Tailwind CSS.')}
        </p>

        <div className="flex justify-center gap-4 mb-4">
          <a href="https://github.com/mohamedabdellahalsayed-source" target="_blank" rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-[#121019] flex items-center justify-center hover:bg-[#7F77DD] transition">
            <img src={`${import.meta.env.BASE_URL}github-icon.svg`} alt="GitHub" className="w-5 h-5" />
          </a>
          <a href="https://www.linkedin.com/in/mohamed-abdellah-416925432" target="_blank" rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-[#121019] flex items-center justify-center hover:bg-[#7F77DD] transition">
            <img src={`${import.meta.env.BASE_URL}linkedin-icon.svg`} alt="LinkedIn" className="w-5 h-5" />
          </a>
          <a href="https://www.facebook.com/share/19Mw9of6oh/" target="_blank" rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-[#121019] flex items-center justify-center hover:bg-[#7F77DD] transition">
            <img src={`${import.meta.env.BASE_URL}facebook-icon.svg`} alt="Facebook" className="w-5 h-5" />
          </a>
        </div>

        <div className="flex justify-center gap-4">
          <a href="#projects" className="bg-[#7F77DD] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#534AB7] transition">
            {t('View My Work')}
          </a>
          <a href="#contact" className="border border-[#7F77DD] text-[#AFA9EC] px-6 py-3 rounded-lg font-medium hover:bg-[#7F77DD]/10 transition">
            {t('Contact Me')}
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
