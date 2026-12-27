import { useEffect, useState } from 'react'

export const SECTIONS = ['home', 'about', 'projects', 'contact']

export default function Nav({ brand }) {
  const [current, setCurrent] = useState('home')

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    SECTIONS.forEach((id) => seen.observe(document.getElementById(id)))
    return () => seen.disconnect()
  }, [])

  return (
    <nav aria-label="main" className="fixed inset-x-2 top-2 z-20 flex h-14 items-center justify-between rounded-full border border-paper/15 bg-black/75 px-4 backdrop-blur-md sm:inset-x-4 sm:top-3 sm:px-6">
      <a href="#home" className="glow-text font-display text-base font-bold [--glow:#d1143c] sm:text-2xl">{brand}</a>
      <ul className="flex gap-0.5 text-sm sm:gap-2 sm:text-base">
        {SECTIONS.map((id) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={current === id ? 'true' : undefined}
              className={`block rounded-full px-1.5 py-1 transition sm:px-4 ${current === id ? 'bg-paper/12 font-bold text-paper' : 'text-mute hover:text-paper'}`}>
              {id}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
