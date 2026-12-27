import { useEffect } from 'react'
import { asset } from '../lib/asset.js'

export function useTabTitle(fallback) {
  useEffect(() => {
    let tab = { title: fallback, comebacks: ['comeback'] }
    let alive = true
    const update = () => {
      const list = tab.comebacks
      document.title = document.hidden ? list[Math.floor(Math.random() * list.length)] : tab.title
    }
    fetch(asset('/tab.json'), { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        if (!alive) return
        tab = {
          title: data.title || tab.title,
          comebacks: data.comebacks?.length ? data.comebacks : tab.comebacks,
        }
        update()
      })
      .catch(() => {})
    document.addEventListener('visibilitychange', update)
    return () => {
      alive = false
      document.removeEventListener('visibilitychange', update)
    }
  }, [fallback])
}
