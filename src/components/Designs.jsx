import { useEffect, useState } from 'react'
import { useLanguage } from '../context/useLanguage'

const base = import.meta.env.BASE_URL

// الأسماء اتظبطت حسب محتوى كل صورة (راجعها وعدّل أي اسم مش مناسب)
const designs = [
  { title: 'Pizza 20% Off Post', image: `${base}designs/design-1.png` },
  { title: 'Red Bull Energy Drink Ad', image: `${base}designs/design-2.jpeg` },
  { title: 'Burger Instagram Post', image: `${base}designs/design-3.png` },
  { title: 'KitKat Ad', image: `${base}designs/design-4.png` },
  { title: 'Maraya Yogurt Ad', image: `${base}designs/design-5.png` },
  { title: 'Restaurant Burger Ad', image: `${base}designs/design-6.png` },
  { title: 'Pizza Instagram Post', image: `${base}designs/design-7.png` },
  { title: 'Hot Burger Post', image: `${base}designs/design-8.png` },
  { title: 'Creative Design', image: `${base}designs/design-9.png` },
]

// عدد التصميمات الظاهرة في البداية. زرار "عرض المزيد" بيظهر بس لو التصميمات أكتر منه
const INITIAL_COUNT = 6

function Designs() {
  const { t } = useLanguage()
  const [showAll, setShowAll] = useState(false)
  const [index, setIndex] = useState(null) // رقم التصميم المفتوح في العرض المكبّر

  const visible = showAll ? designs : designs.slice(0, INITIAL_COUNT)
  const selected = index === null ? null : visible[index]

  const close = () => setIndex(null)
  const prev = () => setIndex((i) => (i - 1 + visible.length) % visible.length)
  const next = () => setIndex((i) => (i + 1) % visible.length)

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
  }, [index, visible.length])

  return (
    // قسم غامق: خلفية تيل ونص كريمي
    <section id="designs" className="bg-teal py-14 text-cream sm:py-20">
      <div className="shell reveal">
        {/* العنوان */}
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl rtl:tracking-normal">
            {t('My Designs')}
          </h2>
          <p className="mt-2 text-cream/70">
            {t('A selection of my graphic design and social media work')}
          </p>
          <span className="mx-auto mt-3 block h-1 w-12 rounded-full bg-cream" aria-hidden="true" />
        </div>

        {/* كروت أصغر: عرض محدود ومسافات أقل */}
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-3">
          {visible.map((design, i) => (
            <button
              key={design.image}
              type="button"
              onClick={() => setIndex(i)}
              className="group block overflow-hidden rounded-xl border border-cream/15 bg-cream/5 text-start transition duration-300 hover:-translate-y-1 hover:border-cream/50"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-cream/10">
                <img
                  src={design.image}
                  alt={t(design.title)}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-teal/80 via-teal/10 to-transparent p-3 opacity-0 transition duration-300 group-hover:opacity-100"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-teal">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                  </span>
                </div>
              </div>
              <div className="px-3 py-2.5">
                <h3 className="truncate text-xs font-semibold">{t(design.title)}</h3>
              </div>
            </button>
          ))}
        </div>

        {/* الزرار بيظهر بس لو التصميمات أكتر من 6 */}
        {designs.length > INITIAL_COUNT && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              className="inline-flex items-center gap-2 rounded-xl border border-cream/40 px-6 py-2.5 text-sm font-semibold transition duration-200 hover:border-cream hover:bg-cream/10"
            >
              {showAll ? t('Show Less') : t('Show More')}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-4 w-4 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`}
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>
        )}

        {/* العرض المكبّر */}
        {selected && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-teal/95 p-4 text-cream backdrop-blur-sm sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={t(selected.title)}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label={t('Close')}
              className="absolute end-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 text-lg transition hover:bg-cream hover:text-teal"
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
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 text-2xl transition hover:bg-cream hover:text-teal sm:left-6"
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
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 text-2xl transition hover:bg-cream hover:text-teal sm:right-6"
            >
              ›
            </button>

            <figure className="w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
              <img
                src={selected.image}
                alt={t(selected.title)}
                className="max-h-[78vh] w-full rounded-xl object-contain shadow-[0_0_40px_rgba(0,0,0,0.5)]"
              />
              <figcaption className="mt-5 text-center">
                <p className="text-sm font-medium">{t(selected.title)}</p>
                <p dir="ltr" className="mt-1 text-xs text-cream/70">
                  {index + 1} / {visible.length}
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

