import { useEffect, useState } from 'react'

export function useContributions(api, username) {
  const [total, setTotal] = useState(undefined)
  useEffect(() => {
    if (!api) return
    let alive = true
    fetch(`${api}${encodeURIComponent(username)}?y=last`, { signal: AbortSignal.timeout(8000) })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => alive && setTotal(d.total?.lastYear ?? '?'))
      .catch(() => alive && setTotal('?'))
    return () => { alive = false }
  }, [api, username])
  return total
}
