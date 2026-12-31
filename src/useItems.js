import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import { useLanguage } from './context/useLanguage'

export function useItems(section) {
  const { language } = useLanguage()
  const [items, setItems] = useState([])

  useEffect(() => {
    supabase
      .from('portfolio_items')
      .select('*')
      .eq('section', section)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) return console.error(error.message)
        setItems(data)
      })
  }, [section])

  return items.map((item) => {
    const pick = (field) => (language === 'ar' && item[`${field}_ar`]) || item[field]

    return {
      ...item,
      title: pick('title'),
      description: pick('description'),
      issuer: pick('issuer'),
      date: pick('date_label'),
      image: item.image_url?.startsWith('http')
        ? item.image_url
        : `${import.meta.env.BASE_URL}${item.image_url}`,
      live: item.live_url,
      github: item.github_url,
    }
  })
}