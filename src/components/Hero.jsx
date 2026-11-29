import { useLanguage } from '../context/useLanguage'

const base = import.meta.env.BASE_URL

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/mohamedabdellahalsayed-source',
    icon: 'github-icon.svg',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mohamed-abdellah-416925432',
    icon: 'linkedin-icon.svg',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/19Mw9of6oh/',
    icon: 'facebook-icon.svg',
  },
]

// الأيقونة بتتلوّن بلون النص الحالي (كريمي) مهما كان لون ملف الـ SVG
function maskStyle(icon) {
  const mask = `url(${base}${icon}) center / contain no-repeat`
  return { WebkitMask: mask, mask }
}

function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="home"
      className="relative isolate mt-[var(--nav-h)] flex min-h-[calc(100dvh-var(--nav-h))] items-center overflow-hidden bg-teal text-cream"
    >
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="shell py-16 sm:py-24">
        {/* كل المحتوى في عمود واحد على الشمال (يمين في العربي) */}
        <div className="max-w-2xl">
          <span
            className="hero-enter inline-flex items-center gap-2.5 rounded-full border border-cream/25 bg-cream/5 px-4 py-1.5 text-sm text-cream/90"
            style={{ '--d': '0.05s' }}
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-cream" aria-hidden="true" />
            {t('Available for opportunities')}
          </span>

          <h1
            className="hero-enter mt-6 font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl rtl:tracking-normal"
            style={{ '--d': '0.15s' }}
          >
            {t('I BUILD, DESIGN & ADVERTISE')}
          </h1>

          <h2
            className="hero-enter mt-5 font-display text-2xl font-semibold uppercase leading-snug tracking-tight sm:text-3xl rtl:tracking-normal"
            style={{ '--d': '0.25s' }}
          >
            {t('SO YOUR')}{' '}
            {/* كلمة BRAND بلون معكوس: خلفية كريمي ونص تيل */}
            <span className="rounded-lg bg-cream px-2.5 py-0.5 text-teal">{t('BRAND')}</span>
            <br />
            {t('GETS SEEN.')}
          </h2>

          <div
            className="hero-enter mt-8 max-w-xl border-s-2 border-cream/50 ps-4"
            style={{ '--d': '0.35s' }}
          >
            <h3 className="mb-1 text-sm font-bold text-cream">{t('About me')}</h3>
            <p className="text-base leading-7 text-cream/75">
              {t(
                "I'm Mohamed Abdellah, a frontend developer, social media designer and media buyer. I build fast, clean websites, design eye-catching content, and run Meta ads that reach the right audience."
              )}
            </p>
          </div>

          <div
            className="hero-enter mt-9 flex flex-wrap items-center gap-3"
            style={{ '--d': '0.45s' }}
          >
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-cream px-6 text-sm font-bold text-teal transition duration-200 hover:-translate-y-0.5 hover:bg-cream/90"
            >
              {t('View My Work')}
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-cream/40 px-6 text-sm font-bold text-cream transition duration-200 hover:-translate-y-0.5 hover:border-cream hover:bg-cream/10"
            >
              {t('Contact Me')}
            </a>
          </div>

          <div className="hero-enter mt-8 flex gap-3" style={{ '--d': '0.55s' }}>
            {socialLinks.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream transition duration-200 hover:-translate-y-0.5 hover:border-cream hover:bg-cream/10"
              >
                <span className="h-5 w-5 bg-current" style={maskStyle(icon)} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero