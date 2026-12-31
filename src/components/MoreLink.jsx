import { useLanguage } from '../context/useLanguage'

export default function MoreLink({ section }) {
  const { language } = useLanguage()

  return (
    <div className="mt-10 flex justify-center">
      <a href={`#/all/${section}`} className="rounded-xl bg-[#7F77DD] px-6 py-3 font-semibold text-white">
        {language === 'ar' ? 'عرض الكل' : 'View more'}
      </a>
    </div>
  )
}