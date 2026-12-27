import { useState } from 'react'

export default function Avatar({ src, name, className }) {
  const [failed, setFailed] = useState('')
  if (!src || failed === src) {
    return (
      <div role="img" aria-label={name} className={`flex items-center justify-center bg-black font-display text-3xl text-gold ${className}`}>
        {name.slice(0, 1)}
      </div>
    )
  }
  return <img src={src} alt={name} onError={() => setFailed(src)} className={`object-cover ${className}`} />
}
