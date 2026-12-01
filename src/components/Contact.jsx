import { useLanguage } from '../context/useLanguage'

const base = import.meta.env.BASE_URL

const emailIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
)

const whatsappIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.87 9.87 0 0 0 12.04 2zm0 18.14h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.55-3.7 8.24-8.24 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.24-.64.81-.78.97-.14.17-.29.19-.53.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.24-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.24.25-.4.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.24-.86.85-.86 2.06 0 1.21.89 2.39 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.19.21-.58.21-1.08.15-1.19-.06-.1-.23-.16-.48-.28z" />
  </svg>
)

// أيقونة اللينكدإن من ملفك في public، وبتتلوّن بلون النص الحالي (mask)
const linkedinIcon = (
  <span
    className="h-5 w-5 bg-current"
    style={{
      WebkitMask: `url(${base}linkedin-icon.svg) center / contain no-repeat`,
      mask: `url(${base}linkedin-icon.svg) center / contain no-repeat`,
    }}
    aria-hidden="true"
  />
)

function Contact() {
  const { t } = useLanguage()

  const channels = [
    {
      key: 'email',
      label: t('Email'),
      value: 'mohamedabdellahalsayed@gmail.com',
      href: 'mailto:mohamedabdellahalsayed@gmail.com',
      icon: emailIcon,
      external: false,
    },
    {
      key: 'whatsapp',
      label: 'WhatsApp',
      value: '01039092343',
      href: 'https://wa.me/201039092343',
      icon: whatsappIcon,
      external: true,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: 'Mohamed Abdellah',
      href: 'https://www.linkedin.com/in/mohamed-abdellah-416925432',
      icon: linkedinIcon,
      external: true,
    },
  ]

  return (
    // قسم غامق: خلفية تيل ونص كريمي
    <section id="contact" className="bg-teal py-14 text-center text-cream sm:py-20">
      <div className="shell reveal">
        {/* العنوان */}
        <div className="mx-auto mb-8 max-w-2xl sm:mb-10">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl rtl:tracking-normal">
            {t('Get In Touch')}
          </h2>
          <p className="mt-2 text-cream/70">
            {t("Have an opportunity or a question? Feel free to reach out — I'd love to hear from you.")}
          </p>
          <span className="mx-auto mt-3 block h-1 w-12 rounded-full bg-cream" aria-hidden="true" />
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3">
          {channels.map((c) => (
            <a
              key={c.key}
              href={c.href}
              {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex flex-col items-center gap-4 rounded-2xl border border-cream/15 bg-cream/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-cream/50 hover:bg-cream/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cream/10 transition duration-300 group-hover:bg-cream group-hover:text-teal">
                {c.icon}
              </span>
              <span className="min-w-0">
                <span className="block font-display text-base font-bold">{c.label}</span>
                {/* dir=ltr عشان الإيميل والرقم يتعرضوا صح في العربي */}
                <span dir="ltr" className="mt-1 block break-all text-[13px] text-cream/70">
                  {c.value}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact