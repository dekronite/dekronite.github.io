import { useCallback, useEffect, useRef, useState } from 'react'

const savedVolume = () => {
  try { return Number(localStorage.getItem('volume') ?? 0.5) } catch { return 0.5 }
}

function loadApi() {
  if (window.SC?.Widget) return Promise.resolve(window.SC)
  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://w.soundcloud.com/player/api.js'
    script.onload = () => resolve(window.SC)
    script.onerror = () => { script.remove(); reject(new Error('soundcloud blocked')) }
    document.head.append(script)
  })
}

// drives the soundcloud embed. status: loading, ready, error
export function useMusic() {
  const frame = useRef(null)
  const widget = useRef(null)
  const wanted = useRef(false)
  const volumeRef = useRef(savedVolume())
  const [status, setStatus] = useState('loading')
  const [playing, setPlaying] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const [tries, setTries] = useState(0)
  const [volume, setVolumeState] = useState(volumeRef.current)
  const [time, setTime] = useState({ now: 0, total: 0 })

  useEffect(() => {
    let alive = true
    const fail = setTimeout(() => alive && setStatus((s) => (s === 'loading' ? 'error' : s)), 12000)
    loadApi().then((SC) => {
      if (!alive) return
      const w = SC.Widget(frame.current)
      const on = SC.Widget.Events
      w.bind(on.READY, () => {
        widget.current = w
        setStatus('ready')
        w.setVolume(volumeRef.current * 100)
        w.getDuration((ms) => setTime((t) => ({ ...t, total: ms / 1000 })))
        if (wanted.current) w.play()
      })
      w.bind(on.PLAY, () => { setPlaying(true); setBlocked(false) })
      w.bind(on.PAUSE, () => setPlaying(false))
      w.bind(on.PLAY_PROGRESS, (e) => setTime((t) => ({ ...t, now: e.currentPosition / 1000 })))
      w.bind(on.FINISH, () => { w.seekTo(0); w.play() })
      w.bind(on.ERROR, () => setStatus('error'))
    }).catch(() => alive && setStatus('error'))
    return () => { alive = false; clearTimeout(fail) }
  }, [])

  // some browsers only allow a tap inside the embed itself, so show it if play does nothing
  useEffect(() => {
    if (playing || status !== 'ready') return
    const timer = setTimeout(() => wanted.current && setBlocked(true), 3000)
    return () => clearTimeout(timer)
  }, [playing, status, tries])

  const play = useCallback(() => {
    wanted.current = true
    widget.current?.play()
    setTries((n) => n + 1)
  }, [])

  const pause = () => {
    wanted.current = false
    setBlocked(false)
    widget.current?.pause()
  }

  const setVolume = (v) => {
    volumeRef.current = v
    setVolumeState(v)
    widget.current?.setVolume(v * 100)
    try { localStorage.setItem('volume', v) } catch { /* private mode */ }
  }

  const seek = (s) => {
    widget.current?.seekTo(s * 1000)
    setTime((t) => ({ ...t, now: s }))
  }

  return { frame, status, playing, blocked, volume, time, play, pause, setVolume, seek }
}
