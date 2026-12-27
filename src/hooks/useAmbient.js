import { useCallback, useEffect, useRef, useState } from 'react'

const read = () => {
  try { return Number(localStorage.getItem('volume') ?? 0.4) } catch { return 0.4 }
}

// a quiet low chord with a slow swell, so no audio file is needed
function createSynth() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)()
  const master = ctx.createGain()
  const filter = ctx.createBiquadFilter()
  const swell = ctx.createGain()
  const lfo = ctx.createOscillator()
  const depth = ctx.createGain()
  master.gain.value = 0
  filter.type = 'lowpass'
  filter.frequency.value = 520
  swell.gain.value = 0.7
  lfo.frequency.value = 0.07
  depth.gain.value = 0.3
  lfo.connect(depth).connect(swell.gain)
  filter.connect(swell).connect(master).connect(ctx.destination)
  for (const hz of [73.42, 110, 146.83, 174.61, 220.4]) {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = hz < 150 ? 'triangle' : 'sine'
    osc.frequency.value = hz
    gain.gain.value = 9 / hz
    osc.connect(gain).connect(filter)
    osc.start()
  }
  lfo.start()
  return {
    play: () => ctx.resume(),
    pause: () => ctx.suspend(),
    volume: (v) => master.gain.setTargetAtTime(v, ctx.currentTime, 0.6),
    destroy: () => ctx.close(),
  }
}

function createFile(url) {
  const audio = new Audio(url)
  audio.loop = true
  return {
    play: () => audio.play(),
    pause: () => audio.pause(),
    volume: (v) => { audio.volume = v },
    destroy: () => audio.pause(),
  }
}

export function useAmbient(url) {
  const player = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(read)

  // must run inside a click or key press, or the browser blocks it
  const start = useCallback(async () => {
    if (!url) return
    try {
      player.current ??= url === 'synth' ? createSynth() : createFile(url)
      player.current.volume(read())
      await player.current.play()
      setPlaying(true)
    } catch {
      setPlaying(false)
    }
  }, [url])

  const toggle = () => {
    if (!playing) return start()
    player.current.pause()
    setPlaying(false)
  }

  const change = (v) => {
    setVolume(v)
    player.current?.volume(v)
    try { localStorage.setItem('volume', v) } catch { /* private mode */ }
  }

  useEffect(() => () => { player.current?.destroy(); player.current = null }, [])

  return { playing, volume, start, toggle, change }
}
