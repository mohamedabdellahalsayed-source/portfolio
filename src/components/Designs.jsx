import { useEffect, useState } from 'react'
import { useLanguage } from '../context/useLanguage'

const base = import.meta.env.BASE_URL

const designs = [
  { title: 'Social Media Design 1', image: `${base}designs/design-1.png` },
  { title: 'Social Media Design 2', image: `${base}designs/design-2.jpeg` },
  { title: 'Burger Instagram Post', image: `${base}designs/design-3.png` },
  { title: 'Maraya Yogurt Ad 1', image: `${base}designs/design-4.png` },
  { title: 'Maraya Yogurt Ad 2', image: `${base}designs/design-5.png` },
  { title: 'Restaurant Burger Ad', image: `${base}designs/design-6.png` },
  { title: 'Pizza Instagram Post', image: `${base}designs/design-7.png` },
  { title: 'Hot Burger Post', image: `${base}designs/design-8.png` },
  { title: 'Creative Design', image: `${base}designs/design-9.png` },
]

function Designs() {
  const { t } = useLanguage()
  const [index, setIndex] = useState(null) // رقم التصميم المفتوح في العرض المكبّر
  const selected = index === null ? null : designs[index]

  const close = () => setIndex(null)
  const prev = () => setIndex((i) => (i - 1 + designs.length) % designs.length)
  const next = () => setIndex((i) => (i + 1) % designs.length)

  // لوحة المفاتيح (Esc / الأسهم) + قفل سكرول الصفحة وقت العرض المكبّر
  useEffect(() => {
    if (index === null) return

    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [index])

  return (
    <section id="designs" className="reveal py-20 sm:py-28">
      <div className="shell">
        {/* العنوان */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t('My Designs')}
          </h2>
          <p className="mt-4 text-muted">
            {t('A selection of my graphic design and social media work')}
          </p>
          <span className="mx-auto mt-5 block h-1 w-12 rounded-full bg-accent" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {designs.map((design, i) => (
            <button
              key={design.image}
              type="button"
              onClick={() => setIndex(i)}
              className="group block overflow-hidden rounded-2xl border border-border bg-surface text-start transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_0_2.5rem_-0.75rem_var(--color-accent-glow)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-surface-2">
                <img
                  src={design.image}
                  alt={t(design.title)}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-bg/80 via-bg/10 to-transparent p-4 opacity-0 transition duration-300 group-hover:opacity-100"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white shadow-[0_0_1.5rem_var(--color-accent-glow)]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-semibold text-white">{t(design.title)}</h3>
              </div>
            </button>
          ))}
        </div>

        {/* العرض المكبّر */}
        {selected && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-bg/95 p-4 backdrop-blur-sm sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={t(selected.title)}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label={t('Close')}
              className="absolute end-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-lg text-white transition hover:bg-white/20"
            >
              ✕
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                prev()
              }}
              aria-label="Previous design"
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-accent sm:left-6"
            >
              ‹
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                next()
              }}
              aria-label="Next design"
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-accent sm:right-6"
            >
              ›
            </button>

            <figure className="w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
              <img
                src={selected.image}
                alt={t(selected.title)}
                className="max-h-[78vh] w-full rounded-xl object-contain shadow-[0_0_40px_rgba(0,0,0,0.6)]"
              />
              <figcaption className="mt-5 text-center">
                <p className="text-sm font-medium text-white">{t(selected.title)}</p>
                <p dir="ltr" className="mt-1 text-xs text-muted">
                  {index + 1} / {designs.length}
                </p>
              </figcaption>
            </figure>
          </div>
        )}
      </div>
    </section>
  )
}

export default Designs