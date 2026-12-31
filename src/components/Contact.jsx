import { useSection } from '../site'
import { useLanguage } from '../context/useLanguage'

function Contact() {
  const { t } = useLanguage()
  const sec = useSection('contact')

  return (
    <section id="contact" className="reveal py-24 px-6 max-w-2xl mx-auto text-center scroll-mt-20 bg-transparent">
      <h2 className="text-3xl font-bold text-white mb-4">
        {sec.title}
      </h2>
      <p className="text-gray-400 mb-12">
        {sec.subtitle}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <a href={`mailto:${sec.email}`}
          className="bg-[#4a3278] border border-white/10 rounded-xl p-6 flex flex-col items-center gap-3 hover:border-[#7F77DD] hover:-translate-y-1 transition duration-300">
          <div className="w-12 h-12 rounded-full bg-[#7F77DD]/15 flex items-center justify-center text-2xl">✉️</div>
          <div>
            <h3 className="text-white font-medium mb-1">{t('Email')}</h3>
            <p className="text-gray-400 text-sm break-all">{sec.email}</p>
          </div>
        </a>
        <a href={sec.whatsapp_url} target="_blank" rel="noopener noreferrer"
          className="bg-[#4a3278] border border-white/10 rounded-xl p-6 flex flex-col items-center gap-3 hover:border-[#7F77DD] hover:-translate-y-1 transition duration-300">
          <div className="w-12 h-12 rounded-full bg-[#7F77DD]/15 flex items-center justify-center text-2xl">💬</div>
          <div>
            <h3 className="text-white font-medium mb-1">WhatsApp</h3>
            <p className="text-gray-400 text-sm">{sec.phone}</p>
          </div>
        </a>
        <a href={sec.linkedin_url} target="_blank" rel="noopener noreferrer"
          className="bg-[#4a3278] border border-white/10 rounded-xl p-6 flex flex-col items-center gap-3 hover:border-[#7F77DD] hover:-translate-y-1 transition duration-300">
          <div className="w-12 h-12 rounded-full bg-[#7F77DD]/15 flex items-center justify-center">
            <img src={`${import.meta.env.BASE_URL}linkedin-icon.svg`} alt="LinkedIn" className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-white font-medium mb-1">LinkedIn</h3>
            <p className="text-gray-400 text-sm">{sec.linkedin_name}</p>
          </div>
        </a>
      </div>
    </section>
  )
}

export default Contact


