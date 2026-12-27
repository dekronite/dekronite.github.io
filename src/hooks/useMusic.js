import { useEffect, useRef, useState } from 'react'
import { renderLoop } from '../lib/synth.js'

const savedVolume = () => {
  try { return Number(localStorage.getItem('volume') ?? 0.5) } catch { return 0.5 }
}

export function useMusic(tracks) {
  const audio = useRef(null)
  audio.current ??= new Audio()
  const [urls, setUrls] = useState(() => tracks.map((t) => t.src))
  const [index, setIndex] = useState(0)
  const [wanted, setWanted] = useState(false)
  const [volume, setVolume] = useState(savedVolume)
  const [time, setTime] = useState({ now: 0, total: 0 })
  const url = urls[index]

  // build the generated loops ahead of the first click
  useEffect(() => {
    let alive = true
    tracks.forEach(async (t, i) => {
      if (t.src) return
      const made = await renderLoop(t.notes).catch(() => '')
      if (alive) setUrls((all) => all.map((u, j) => (j === i ? made : u)))
    })
    return () => { alive = false }
  }, [tracks])

  useEffect(() => {
    const el = audio.current
    const update = () => setTime({ now: el.currentTime, total: el.duration || 0 })
    const next = () => setIndex((i) => (i + 1) % tracks.length)
    el.addEventListener('timeupdate', update)
    el.addEventListener('loadedmetadata', update)
    el.addEventListener('ended', next)
    return () => {
      el.removeEventListener('timeupdate', update)
      el.removeEventListener('loadedmetadata', update)
      el.removeEventListener('ended', next)
      el.pause()
    }
  }, [tracks])

  useEffect(() => {
    const el = audio.current
    if (url && el.dataset.url !== url) {
      el.dataset.url = url
      el.src = url
    }
    if (wanted && url) el.play().catch(() => setWanted(false))
    else el.pause()
  }, [url, wanted])

  useEffect(() => {
    audio.current.volume = volume
    try { localStorage.setItem('volume', volume) } catch { /* private mode */ }
  }, [volume])

  return {
    track: tracks[index],
    playing: wanted,
    volume,
    time,
    setVolume,
    // play() is also called here so it counts as part of the click
    play: () => { if (url) audio.current.play().catch(() => {}); setWanted(true) },
    pause: () => setWanted(false),
    step: (by) => setIndex((i) => (i + by + tracks.length) % tracks.length),
    seek: (s) => { audio.current.currentTime = s },
  }
}
