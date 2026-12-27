import { useCallback, useEffect, useRef, useState } from 'react'
import { CONFIG } from './config.js'
import Background from './components/Background.jsx'
import Gate from './components/Gate.jsx'
import Icon from './components/Icon.jsx'
import Identity from './components/Identity.jsx'
import Links, { Discord } from './components/Links.jsx'
import Projects from './components/Projects.jsx'
import { useAmbient } from './hooks/useAmbient.js'
import { useLanyard } from './hooks/useLanyard.js'

const TABS = ['links', 'projects']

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
  const [gate, setGate] = useState(CONFIG.entryGate)
  const [entered, setEntered] = useState(!CONFIG.entryGate)
  const [tab, setTab] = useState('links')
  const [visited, setVisited] = useState(false)
  const [toast, setToast] = useState('')
  const timer = useRef(null)
  const tabRefs = useRef({})
  const audio = useAmbient(CONFIG.audioUrl)
  const presence = useLanyard(CONFIG.discordId)

  const enter = (sound) => {
    if (sound) audio.start()
    setEntered(true)
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setTimeout(() => setGate(false), still ? 0 : 700)
  }

  useEffect(() => {
    if (!gate) tabRefs.current.links?.focus({ preventScroll: true })
  }, [gate])

  const copy = useCallback(async (text) => {
    const ok = await copyText(text)
    setToast(ok ? `copied ${text}` : `could not copy. here it is: ${text}`)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(''), ok ? 2500 : 8000)
  }, [])

  const select = (next) => {
    setTab(next)
    if (next === 'projects') setVisited(true)
  }

  const onKey = (e) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!move) return
    e.preventDefault()
    const next = TABS[(TABS.indexOf(tab) + move + TABS.length) % TABS.length]
    select(next)
    tabRefs.current[next].focus()
  }

  return (
    <>
      <Background url={CONFIG.backgroundUrl} />
      {gate && <Gate name={CONFIG.username} hasSound={Boolean(CONFIG.audioUrl)} onEnter={enter} />}

      <div inert={gate}>
        {CONFIG.audioUrl && (
          <div className="glass fixed top-3 right-3 z-20 flex items-center gap-2 rounded-full py-1 pr-3 pl-1">
            <button type="button" onClick={audio.toggle} aria-pressed={audio.playing} aria-label="background sound"
              className="flex size-9 cursor-pointer items-center justify-center rounded-full hover:bg-paper/10">
              <Icon name={audio.playing ? 'volume' : 'muted'} />
            </button>
            <input type="range" min="0" max="1" step="0.05" value={audio.volume} aria-label="volume"
              onChange={(e) => audio.change(Number(e.target.value))} className="w-20 accent-crimson" />
          </div>
        )}

        <main className="flex min-h-svh items-center justify-center px-4 py-16">
          <div className="glass w-full max-w-xl rounded-3xl p-5 sm:p-8">
            <Identity config={CONFIG} presence={presence} active={entered} />

            <div role="tablist" aria-label="sections" className="mt-6 mb-4 flex justify-center gap-8 border-b border-paper/10">
              {TABS.map((t) => (
                <button key={t} ref={(el) => { tabRefs.current[t] = el }} role="tab" type="button" id={`tab-${t}`}
                  aria-selected={tab === t} aria-controls={`panel-${t}`} tabIndex={tab === t ? 0 : -1}
                  onClick={() => select(t)} onKeyDown={onKey}
                  className={`-mb-px cursor-pointer border-b-2 px-1 pb-2 font-semibold ${tab === t ? 'border-crimson text-paper' : 'border-transparent text-mute hover:text-paper'}`}>
                  {t}
                </button>
              ))}
            </div>

            <div role="tabpanel" id="panel-links" aria-labelledby="tab-links" hidden={tab !== 'links'} className="space-y-3">
              <Discord config={CONFIG} presence={presence} onCopy={copy} />
              <Links links={CONFIG.links} onCopy={copy} />
            </div>
            <div role="tabpanel" id="panel-projects" aria-labelledby="tab-projects" hidden={tab !== 'projects'}>
              {visited && <Projects config={CONFIG} />}
            </div>
          </div>
        </main>
      </div>

      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
        {toast && <p className="max-w-full rounded-xl bg-paper px-4 py-2 text-sm font-semibold break-all text-ink shadow-xl">{toast}</p>}
      </div>
    </>
  )
}
