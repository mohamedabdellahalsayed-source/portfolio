import { useSection } from '../site'
import { useItems } from '../useItems'
import { useLanguage } from '../context/useLanguage'


function About() {
  const { t } = useLanguage()
  const sec = useSection('about')
  const hero = useSection('hero')
  const services = (sec.services || []).map((x) => x.name)
  const projectCount = useItems('projects').length
  const designCount = useItems('designs').length
  const certificateCount = useItems('certificates').length

  const stats = [
    { label: t('Years Learning'), value: sec.years },
    { label: t('Projects Shipped'), value: projectCount },
    { label: t('Designs Created'), value: designCount },
    { label: t('Certificates'), value: certificateCount },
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
            {sec.title}
          </h2>
          <p className="mt-2 text-teal/70">
            {sec.role} — {services.map((s) => t(s)).join(' · ')}
          </p>
          <span className="mx-auto mt-3 block h-1 w-12 rounded-full bg-teal" aria-hidden="true" />
        </div>

        <div className="grid items-start gap-6 md:grid-cols-2 md:gap-8">
          {/* الكارت الأساسي */}
          <div className="rounded-2xl border border-teal/15 bg-teal/5 p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-4">
              <div>
                <h3 className="font-display text-lg font-bold tracking-tight">{hero.first_name} {hero.last_name}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.22em] text-teal/70 rtl:tracking-normal">
                  {sec.role}
                </p>
              </div>
            </div>

            <p className="text-sm leading-7 text-teal/80">
              {sec.bio}
            </p>

            <hr className="my-6 border-teal/15" />

            <p className="text-sm leading-7 text-teal/80">
              {sec.bio2}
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
                      ↗︎
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* كارت معكوس: تيل بنص كريمي */}
            <div className="rounded-2xl border border-white p-6 text-white sm:p-8">
              <p className="flex items-start gap-3 text-xl leading-9 text-white">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-2.5 w-2.5 flex-none animate-pulse rounded-full bg-white"
                />
                <span>
                  {sec.availability || `${t('Available for opportunities')} — ${t('Based in Egypt')}, ${t('working worldwide')}.`}
                </span>
              </p>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center justify-center rounded-xl bg-[#7F77DD] px-8 py-4 text-lg font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#534AB7]"
              >
                {sec.button || t('Contact Me')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About



