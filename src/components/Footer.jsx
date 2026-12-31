import { useLanguage } from '../context/useLanguage'
import { useSection, useSections } from '../site'

function Footer() {
  const { language } = useLanguage()
  const sec = useSection('footer')
  const links = useSections().filter((s) => s.visible && s.nav_label)
  const [first, ...rest] = (sec.name || '').split(' ')

  return (
    <footer className="border-t border-white/10 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
        <h2 className="text-lg font-bold text-white">
          {first} <span className="text-[#7F77DD]">{rest.join(' ')}</span>
        </h2>

        <ul className="flex flex-wrap justify-center gap-6 text-sm text-gray-300">
          {links.map((s) => (
            <li key={s.key}>
              <a href={`#${s.key}`} className="transition hover:text-[#AFA9EC]">
                {(language === 'ar' && s.nav_label_ar) || s.nav_label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} {sec.name}. {sec.rights}
        </p>
      </div>
    </footer>
  )
}

export default Footer