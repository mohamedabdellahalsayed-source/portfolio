import { useSection } from '../site'
import { useLanguage } from '../context/useLanguage'

function Footer() {
  const { t } = useLanguage()
  const sec = useSection('footer')

  return (
    <footer className="bg-transparent border-t border-white/10 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-white">
          {sec.name}
        </h2>

        <ul className="flex flex-wrap justify-center gap-6 text-gray-400 text-sm">
          <li><a href="#about" className="hover:text-[#AFA9EC] transition">{t('About')}</a></li>
          <li><a href="#skills" className="hover:text-[#AFA9EC] transition">{t('Skills')}</a></li>
          <li><a href="#projects" className="hover:text-[#AFA9EC] transition">{t('Projects')}</a></li>
          <li><a href="#certificates" className="hover:text-[#AFA9EC] transition">{t('Certificates')}</a></li>
          <li><a href="#contact" className="hover:text-[#AFA9EC] transition">{t('Contact')}</a></li>
        </ul>

        <p className="text-gray-500 text-xs">
          © {new Date().getFullYear()} {sec.name}. {sec.rights}
        </p>
      </div>
    </footer>
  )
}

export default Footer


