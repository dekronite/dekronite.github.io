import { useEffect } from 'react'

export function useReveal(active) {
  useEffect(() => {
    if (!active) return
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.intersectionRatio >= 0.15) e.target.classList.add('in')
        else if (!e.isIntersecting) e.target.classList.remove('in')
      }
    }, { threshold: [0, 0.15] })
    document.querySelectorAll('.section').forEach((s) => seen.observe(s))
    return () => seen.disconnect()
  }, [active])
}
