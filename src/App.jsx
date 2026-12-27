import { useCallback, useEffect, useRef, useState } from 'react'
import { CONFIG } from './config.js'
import { asset } from './lib/asset.js'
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
import { useReveal } from './hooks/useReveal.js'
import { useTabTitle } from './hooks/useTabTitle.js'

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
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
  const music = useMusic()
  const presence = useLanyard(CONFIG.discordId)
  const github = useGithub(CONFIG.githubUsername)
  const contributions = useContributions(CONFIG.contributionsApi, CONFIG.githubUsername)
  usePointer()
  useReveal(entered)
  useTabTitle(CONFIG.title)

  useEffect(() => {
    document.documentElement.style.overflow = entered ? '' : 'hidden'
  }, [entered])

  const enter = () => {
    music.play()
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
    <div>
      {gate && <Gate title={CONFIG.siteName} art={asset(CONFIG.art.hero)} onEnter={enter} />}
      <div inert={!entered}>
        <Nav brand={CONFIG.brand} />
        <main>
          <Home config={CONFIG} github={github} contributions={contributions} presence={presence} />
          <About config={CONFIG} />
          <Projects config={CONFIG} github={github} contributions={contributions} />
          <Contact config={CONFIG} presence={presence} onCopy={copy} />
        </main>
      </div>
      <Player music={music} track={CONFIG.music} />
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center px-4">
        {toast && <p className="max-w-full rounded-full bg-paper px-5 py-2 font-bold break-all text-black shadow-lg">{toast}</p>}
      </div>
    </div>
  )
}
