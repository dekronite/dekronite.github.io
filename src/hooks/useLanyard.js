import { useEffect, useState } from 'react'

export function useLanyard(id) {
  const [state, setState] = useState({ loading: Boolean(id), data: null })

  useEffect(() => {
    if (!id) return
    let alive = true
    const load = async () => {
      if (document.hidden) return
      try {
        const res = await fetch(`https://api.lanyard.rest/v1/users/${id}`, { signal: AbortSignal.timeout(8000) })
        const body = await res.json()
        if (alive) setState({ loading: false, data: body.success ? body.data : null })
      } catch {
        if (alive) setState({ loading: false, data: null })
      }
    }
    load()
    const timer = setInterval(load, 30000)
    document.addEventListener('visibilitychange', load)
    return () => {
      alive = false
      clearInterval(timer)
      document.removeEventListener('visibilitychange', load)
    }
  }, [id])

  return state
}
