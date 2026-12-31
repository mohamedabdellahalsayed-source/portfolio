import { useSection, asset } from '../site'
import { useEffect, useRef } from 'react'

export default function HeroPhoto({ ready }) {
  const box = useRef(null)

  useEffect(() => {
    if (!ready) return
    const el = box.current
    const mouse = { x: -999, y: -999 }
    const start = performance.now()
    let frame

    const draw = (now) => {
      const t = (now - start - 1200) / 1800 // الشكل الآلي بيفضل 1.2 ثانية
      const { width, height } = el.getBoundingClientRect()
      let x = mouse.x, y = mouse.y, r = 70, mode = 'hover'
      if (t < 1) {
        // دايرة بتكبر من الوش وتظهر الصورة الحقيقية
        x = width / 2
        y = height * 0.18
        r = Math.max(0, t) ** 2 * height * 1.1
        mode = 'intro'
      }
      el.dataset.mode = mode
      el.style.setProperty('--x', `${x}px`)
      el.style.setProperty('--y', `${y}px`)
      el.style.setProperty('--r', `${r}px`)
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)

    const move = (e) => {
      const rect = el.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    window.addEventListener('pointermove', move)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
    }
  }, [ready])

  const base = import.meta.env.BASE_URL
  const hero = useSection('hero')
  const photo = asset(hero.image_url || 'me.png')
  const effect = asset(hero.effect_url || 'me-effect.png')

  return (
    <div ref={box} data-mode="intro" className="hero-photo relative w-full max-w-md mx-auto">
      <img src={`${photo}`} alt="Mohamed Abdellah" className="real block w-full" />
      <img src={effect} alt="" className="robot absolute inset-0 w-full h-full" />
      {/* الحافة المتوهجة، مقصوصة على شكل الجسم */}
      <div
        className="ring absolute inset-0 pointer-events-none"
        style={{ WebkitMaskImage: `url(${photo})`, maskImage: `url(${photo})`, maskSize: '100% 100%' }}
      />
      <style>{`
        .hero-photo { --x: -999px; --y: -999px; --r: 0px; }
        .hero-photo[data-mode='intro'] .robot,
        .hero-photo[data-mode='hover'] .real {
          mask-image: radial-gradient(circle var(--r) at var(--x) var(--y), transparent 98%, #000 100%);
        }
        .hero-photo[data-mode='intro'] .real,
        .hero-photo[data-mode='hover'] .robot {
          mask-image: radial-gradient(circle var(--r) at var(--x) var(--y), #000 98%, transparent 100%);
        }
        .hero-photo .ring {
          background: radial-gradient(circle calc(var(--r) + 14px) at var(--x) var(--y),
            transparent 70%, #b9a6ff 85%, #6d4bff 90%, transparent 100%);
        }
      `}</style>
    </div>
  )
}



