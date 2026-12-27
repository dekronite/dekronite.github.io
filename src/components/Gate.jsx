import { useState } from 'react'

const embers = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 47) % 100}%`,
  size: 2 + (i % 3),
  duration: `${12 + ((i * 7) % 11)}s`,
  delay: `-${(i * 5) % 17}s`,
}))

export default function Gate({ name, hasSound, onEnter }) {
  const [leaving, setLeaving] = useState(false)

  const enter = (sound) => {
    if (leaving) return
    setLeaving(true)
    onEnter(sound)
  }

  return (
    <div onClick={() => enter(true)} role="dialog" aria-modal="true" aria-label="enter site"
      className={`fixed inset-0 z-40 flex cursor-pointer flex-col items-center justify-center gap-6 overflow-hidden bg-ink transition-opacity duration-700 ${leaving ? 'pointer-events-none opacity-0' : ''}`}>
      <div className="grain" />
      {embers.map((e, i) => (
        <span key={i} className="ember" aria-hidden="true"
          style={{ left: e.left, width: e.size, height: e.size, animationDuration: e.duration, animationDelay: e.delay }} />
      ))}
      <p className="font-display text-6xl sm:text-7xl">{name}</p>
      <button autoFocus className="relative cursor-pointer rounded-full border border-gold/40 px-6 py-2.5 text-gold hover:bg-gold/10"
        onClick={(e) => { e.stopPropagation(); enter(true) }}>
        click to enter
      </button>
      {hasSound && (
        <button className="relative cursor-pointer text-sm text-mute underline underline-offset-4 hover:text-paper"
          onClick={(e) => { e.stopPropagation(); enter(false) }}>
          enter without sound
        </button>
      )}
    </div>
  )
}
