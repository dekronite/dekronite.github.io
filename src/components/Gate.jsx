import { useState } from 'react'

export default function Gate({ title, art, onEnter }) {
  const [leaving, setLeaving] = useState(false)

  const enter = () => {
    if (leaving) return
    setLeaving(true)
    onEnter()
  }

  return (
    <div role="dialog" aria-modal="true" aria-label="enter site" onClick={() => enter()}
      className={`fixed inset-0 z-30 overflow-hidden bg-void transition-opacity duration-700 ${leaving ? 'pointer-events-none opacity-0' : ''}`}>
      <img src={art} alt="" className="absolute inset-0 size-full object-cover object-[78%_top]" />
      <div className="relative flex h-full flex-col items-center justify-center gap-16 px-4">
        <h1 className="intro font-display text-5xl font-extrabold [text-shadow:0_2px_4px_#000] sm:text-7xl">{title}</h1>
        <div className="intro flex flex-col items-center gap-3" style={{ '--i': 2 }}>
          <button autoFocus onClick={(e) => { e.stopPropagation(); enter() }}
            className="frame lift w-56 !rounded-full border-2 border-gold py-3 text-xl font-bold">
            enter
          </button>
        </div>
      </div>
    </div>
  )
}
