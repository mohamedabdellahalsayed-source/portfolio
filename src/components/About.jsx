import { useLanguage } from '../context/useLanguage'

const services = ['Graphic Design', 'Front-End Development']

function About() {
  const { t } = useLanguage()

  const stats = [
    { label: t('Years Learning'), value: '1+' },
    { label: t('Projects Shipped'), value: '6' },
    { label: t('Designs Created'), value: '9' },
    { label: t('Certificates'), value: '2' },
  ]

  return (
    // قسم فاتح: خلفية كريمي ونص تيل
    <section id="about" className="bg-cream pb-14 pt-8 text-teal sm:pb-20 sm:pt-12">
      <div className="shell reveal">
        {/* العنوان */}
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-teal/70 rtl:tracking-normal">
            {t('Who I am')}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl rtl:tracking-normal">
            {t('About Me')}
          </h2>
          <p className="mt-2 text-teal/70">
            {t('Creative Digital Specialist')} — {services.map((s) => t(s)).join(' · ')}
          </p>
          <span className="mx-auto mt-3 block h-1 w-12 rounded-full bg-teal" aria-hidden="true" />
        </div>

        <div className="grid items-start gap-6 md:grid-cols-2 md:gap-8">
          {/* الكارت الأساسي */}
          <div className="rounded-2xl border border-teal/15 bg-teal/5 p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-4">
              {/* دايرة تيل ورا اللوجو عشان يبان على الخلفية الفاتحة */}
              <span className="flex h-16 w-16 flex-none items-center justify-center rounded-full bg-teal">
                <img
                  src={`${import.meta.env.BASE_URL}logo-monogram.png`}
                  alt="MO7AMED monogram"
                  className="h-full w-full rounded-full object-contain"
                />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold tracking-tight">Mohamed Abdellah</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.22em] text-teal/70 rtl:tracking-normal">
                  {t('Creative Digital Specialist')}
                </p>
              </div>
            </div>

            <p className="text-sm leading-7 text-teal/80">
              {t(
                "Student at the Faculty of Science, Al-Azhar University, with a strong passion for frontend development and visual design. I enjoy turning ideas into real, working projects and I'm always looking for opportunities to learn and grow."
              )}
            </p>

            <hr className="my-6 border-teal/15" />

            <p className="text-sm leading-7 text-teal/80">
              {t(
                "I've built a solid foundation in HTML, CSS, and JavaScript, and I'm now focused on React and Tailwind CSS to create clean, modern, and interactive web experiences — from small UI components to complete applications. Alongside coding, I design social media content and brand visuals."
              )}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-teal/15 bg-cream px-4 py-3 transition duration-300 hover:border-teal/60"
                >
                  <div className="font-display text-2xl font-bold tracking-tight">{s.value}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.16em] text-teal/70 rtl:tracking-normal">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* العمود التاني */}
          <div className="flex h-full flex-col gap-6">
            <div className="rounded-2xl border border-teal/15 bg-teal/5 p-6 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-teal/70 rtl:tracking-normal">
                {t('Services')}
              </span>
              <ul className="mt-5 space-y-4">
                {services.map((service) => (
                  <li
                    key={service}
                    className="group flex items-center justify-between border-b border-teal/15 pb-3 text-sm font-medium last:border-0 last:pb-0"
                  >
                    {t(service)}
                    <span
                      aria-hidden="true"
                      className="inline-block text-teal/50 transition-colors duration-300 group-hover:text-teal rtl:-scale-x-100"
                    >
                      ↗
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* كارت معكوس: تيل بنص كريمي */}
            <div className="rounded-2xl bg-teal p-6 text-cream sm:p-8">
              <p className="flex items-start gap-3 text-sm leading-7 text-cream/80">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-2.5 w-2.5 flex-none animate-pulse rounded-full bg-cream"
                />
                <span>
                  {t('Available for opportunities')} — {t('Based in Egypt')}, {t('working worldwide')}.
                </span>
              </p>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center justify-center rounded-xl bg-cream px-5 py-2.5 text-sm font-semibold text-teal transition duration-200 hover:-translate-y-0.5 hover:bg-cream/90"
              >
                {t('Contact Me')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

