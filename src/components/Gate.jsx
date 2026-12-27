import { useState } from 'react'

export default function Gate({ title, art, onEnter }) {
  const [leaving, setLeaving] = useState(false)

  const enter = (sound) => {
    if (leaving) return
    setLeaving(true)
    onEnter(sound)
  }

  return (
    <div role="dialog" aria-modal="true" aria-label="enter site" onClick={() => enter(true)}
      className={`fixed inset-0 z-30 overflow-hidden bg-void transition-opacity duration-700 ${leaving ? 'pointer-events-none opacity-0' : ''}`}>
      <img src={art} alt="" className="hero-art absolute inset-0 size-full object-cover object-[78%_top]" />
      <div className="relative flex h-full flex-col items-center justify-center gap-16 px-4">
        <h1 className="font-display text-5xl font-bold [text-shadow:0_2px_4px_#000,0_0_24px_#000] sm:text-7xl">{title}</h1>
        <div className="flex flex-col items-center gap-3">
          <button autoFocus onClick={(e) => { e.stopPropagation(); enter(true) }}
            className="frame lift w-56 !rounded-full py-3 font-display text-xl [--glow:#b5e286]">
            enter
          </button>
          <button onClick={(e) => { e.stopPropagation(); enter(false) }}
            className="rounded-full bg-black/70 px-4 py-1 text-base text-mute underline underline-offset-4 hover:text-paper">
            enter without music
          </button>
        </div>
      </div>
    </div>
  )
}
