import { useEffect, useState } from 'react'
import { useLanguage } from '../context/useLanguage'

function BackToTop() {
  const { t } = useLanguage()
  const [visible, setVisible] = useState(false)

  // يظهر الزرار بعد ما تنزل 600px
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={t('Back to top')}
      // تيل بإطار كريمي: بيبان على الأقسام الغامقة (بالإطار) والفاتحة (بالخلفية)
      className={`fixed bottom-5 end-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border-2 border-cream bg-teal text-cream shadow-lg transition duration-300 hover:bg-cream hover:text-teal ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <line x1="12" y1="19" x2="12" y2="5" />
        <polyline points="5 12 12 5 19 12" />
      </svg>
    </button>
  )
}

export default BackToTop



