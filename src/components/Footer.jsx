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

const socials = [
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

function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-border bg-bg py-10">
      <div className="shell flex flex-col items-center gap-6 text-center">
        <a href="#" className="flex items-center gap-3" aria-label="MO7AMED">
          <img
            src={`${base}logo-monogram.png`}
            alt=""
            width="40"
            height="40"
            className="h-10 w-10 rounded-full object-contain ring-1 ring-white/15"
          />
          <span className="font-display text-sm font-bold uppercase tracking-[0.32em] text-white">
            MO7AMED
          </span>
        </a>

        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-white">
                {t(link.label)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex gap-3">
          {socials.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface transition hover:-translate-y-0.5 hover:border-accent-soft hover:bg-accent"
            >
              <img src={`${base}${icon}`} alt="" className="h-5 w-5" />
            </a>
          ))}
        </div>

        <p className="text-xs text-muted">
          © {new Date().getFullYear()} Mohamed Abdellah. {t('All rights reserved.')}
        </p>
      </div>
    </footer>
  )
}

export default Footer