import { useCallback, useEffect, useRef, useState } from 'react'
import { CONFIG } from './config.js'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Gate from './components/Gate.jsx'
import Home from './components/Home.jsx'
import Nav from './components/Nav.jsx'
import Player from './components/Player.jsx'
import Projects from './components/Projects.jsx'
import { useContributions } from './hooks/useContributions.js'
import { useGithub } from './hooks/useGithub.js'
import { useLanyard } from './hooks/useLanyard.js'
import { useMusic } from './hooks/useMusic.js'
import { usePointer } from './hooks/usePointer.js'

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // older browsers and plain http
    const area = Object.assign(document.createElement('textarea'), { value: text })
    document.body.append(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

export default function App() {
  const [gate, setGate] = useState(true)
  const [entered, setEntered] = useState(false)
  const [toast, setToast] = useState('')
  const timer = useRef(null)
  const music = useMusic(CONFIG.tracks)
  const presence = useLanyard(CONFIG.discordId)
  const github = useGithub(CONFIG.githubUsername)
  const contributions = useContributions(CONFIG.contributionsApi, CONFIG.githubUsername)
  usePointer()

  // hold the page still behind the enter screen
  useEffect(() => {
    document.documentElement.style.overflow = entered ? '' : 'hidden'
  }, [entered])

  const enter = (sound) => {
    if (sound) music.play()
    setEntered(true)
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setTimeout(() => setGate(false), still ? 0 : 700)
  }

  const copy = useCallback(async (text) => {
    const ok = await copyText(text)
    setToast(ok ? `copied ${text}` : `could not copy. here it is: ${text}`)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(''), ok ? 2500 : 8000)
  }, [])

  return (
    <div className={music.playing ? 'playing' : ''}>
      {gate && <Gate title={CONFIG.siteName} art={CONFIG.art.hero} onEnter={enter} />}
      <div inert={!entered}>
        <Nav brand={CONFIG.brand} />
        <main>
          <Home config={CONFIG} github={github} contributions={contributions} presence={presence} active={entered} />
          <About config={CONFIG} />
          <Projects config={CONFIG} github={github} contributions={contributions} />
          <Contact config={CONFIG} presence={presence} onCopy={copy} />
        </main>
      </div>
      <Player music={music} />
      <div className="spot" aria-hidden="true" />
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center px-4">
        {toast && <p className="max-w-full rounded bg-paper px-4 py-2 font-semibold break-all text-black shadow-[0_0_30px_#d4af37]">{toast}</p>}
      </div>
    </div>
  )
}
