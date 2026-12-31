import { createContext, useContext } from 'react'
import { useLanguage } from './context/useLanguage'

export const SiteContext = createContext([])

export const asset = (url) =>
  url?.startsWith('http') ? url : `${import.meta.env.BASE_URL}${url}`

function localize(value, ar) {
  if (Array.isArray(value)) return value.map((v) => localize(v, ar))
  if (!value || typeof value !== 'object') return value
  return Object.fromEntries(
    Object.entries(value).map(([k, v]) => [k, (ar && value[`${k}_ar`]) || localize(v, ar)])
  )
}

export const useSections = () => useContext(SiteContext)

export function useSection(key) {
  const sections = useSections()
  const { language } = useLanguage()
  return localize(sections.find((s) => s.key === key)?.data || {}, language === 'ar')
}