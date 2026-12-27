import { useEffect } from 'react'

// eases the pointer position into css variables, so no react re-renders
export function usePointer() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    const target = { x: innerWidth / 2, y: innerHeight / 2 }
    const now = { ...target }
    let frame = 0

    const tick = () => {
      now.x += (target.x - now.x) * 0.09
      now.y += (target.y - now.y) * 0.09
      root.style.setProperty('--mx', ((now.x / innerWidth) * 2 - 1).toFixed(3))
      root.style.setProperty('--my', ((now.y / innerHeight) * 2 - 1).toFixed(3))
      root.style.setProperty('--px', `${now.x}px`)
      root.style.setProperty('--py', `${now.y}px`)
      const moving = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) > 0.5
      frame = moving ? requestAnimationFrame(tick) : 0
    }
    const move = (e) => {
      target.x = e.clientX
      target.y = e.clientY
      frame ||= requestAnimationFrame(tick)
    }
    addEventListener('pointermove', move, { passive: true })
    addEventListener('pointerdown', move, { passive: true })
    return () => {
      removeEventListener('pointermove', move)
      removeEventListener('pointerdown', move)
      cancelAnimationFrame(frame)
    }
  }, [])
}
