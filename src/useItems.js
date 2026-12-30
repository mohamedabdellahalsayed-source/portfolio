import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export function useItems(section) {
  const [items, setItems] = useState([])

  useEffect(() => {
    supabase
      .from('portfolio_items')
      .select('*')
      .eq('section', section)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) return console.error(error.message)

        setItems(data.map((item) => ({
          ...item,
          image: item.image_url?.startsWith('http')
            ? item.image_url
            : `${import.meta.env.BASE_URL}${item.image_url}`,
          live: item.live_url,
          github: item.github_url,
          date: item.date_label,
        })))
      })
  }, [section])

  return items
}