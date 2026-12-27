import { useState } from 'react'

export default function Background({ url }) {
  const [failed, setFailed] = useState(false)
  const media = url && !failed
  const video = media && /\.(mp4|webm)$/i.test(url)
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {!media && <div className="aurora" />}
      {video && (
        <video className="size-full scale-105 object-cover blur-[3px]" src={url} autoPlay={!still}
          muted loop playsInline onError={() => setFailed(true)} />
      )}
      {media && !video && (
        <img className="size-full scale-105 object-cover blur-[3px]" src={url} alt="" onError={() => setFailed(true)} />
      )}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(12_6_19/0.85))]" />
      <div className="grain" />
    </div>
  )
}
