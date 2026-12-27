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
    <nav aria-label="main" className="fixed inset-x-0 top-0 z-20 flex h-16 items-center justify-between border-b border-gold/30 bg-black/75 px-3 backdrop-blur-md sm:px-8">
      <a href="#home" className="glow-text font-display text-lg font-extrabold [--glow:#d1143c] sm:text-3xl">{brand}</a>
      <ul className="flex gap-3 text-base sm:gap-8 sm:text-xl">
        {SECTIONS.map((id) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={current === id ? 'true' : undefined}
              className={`border-b-2 pb-1 transition ${current === id ? 'glow-text border-gold text-paper' : 'border-transparent text-mute hover:text-paper'}`}>
              {id}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
