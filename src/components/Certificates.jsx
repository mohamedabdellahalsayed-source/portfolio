import { useLanguage } from '../context/useLanguage'

const certificates = [
  {
    title: 'JavaScript Course',
    issuer: 'Nouvil Platform',
    date: 'July 2026',
    image: `${import.meta.env.BASE_URL}javascript-course.jpg`,
  },
  {
    title: 'HTML and CSS Course',
    issuer: 'Nouvil Platform',
    date: 'July 2026',
    image: `${import.meta.env.BASE_URL}html-css-course.jpg`,
  },
]

function Certificates() {
  const { t } = useLanguage()

  return (
    <section id="certificates" className="reveal py-20 sm:py-28">
      <div className="shell">
        {/* العنوان */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t('My Certificates')}
          </h2>
          <p className="mt-4 text-muted">
            {t("Courses I've completed to strengthen my frontend fundamentals")}
          </p>
          <span className="mx-auto mt-5 block h-1 w-12 rounded-full bg-accent" aria-hidden="true" />
        </div>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
          {certificates.map((cert) => (
            <article
              key={cert.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_0_2.5rem_-0.75rem_var(--color-accent-glow)]"
            >
              {/* الصورة بتفتح الشهادة كاملة في تبويب جديد */}
              <a
                href={cert.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t(cert.title)}
                className="relative block aspect-video overflow-hidden bg-surface-2"
              >
                {/* object-contain عشان الشهادة تظهر كاملة من غير ما تتقص */}
                <img
                  src={cert.image}
                  alt={t(cert.title)}
                  loading="lazy"
                  className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center bg-bg/60 opacity-0 backdrop-blur-[2px] transition duration-300 group-hover:opacity-100"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white shadow-[0_0_1.5rem_var(--color-accent-glow)]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </span>
                </span>
              </a>

              <div className="p-5">
                <h3 className="font-display text-lg font-bold tracking-tight text-white">
                  {t(cert.title)}
                </h3>
                <p className="mt-1 text-sm text-muted">{t(cert.issuer)}</p>
                <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-accent-soft rtl:tracking-normal">
                  {t(cert.date)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certificates