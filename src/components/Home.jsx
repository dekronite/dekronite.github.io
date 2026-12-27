import { useEffect, useState } from 'react'
import Presence from './Presence.jsx'

function Typewriter({ lines, active }) {
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [step, setStep] = useState({ line: 0, length: 0, deleting: false })
  const text = lines[step.line] ?? ''

  useEffect(() => {
    if (still || !active) return
    const full = !step.deleting && step.length === text.length
    const empty = step.deleting && step.length === 0
    const timer = setTimeout(() => {
      if (full) setStep({ ...step, deleting: true })
      else if (empty) setStep({ line: (step.line + 1) % lines.length, length: 0, deleting: false })
      else setStep({ ...step, length: step.length + (step.deleting ? -1 : 1) })
    }, full ? 2400 : step.deleting ? 22 : 48)
    return () => clearTimeout(timer)
  }, [step, text, lines, still, active])

  return (
    <>
      <span className="sr-only">{lines.join('. ')}</span>
      <span aria-hidden="true">{still ? lines[0] : text.slice(0, step.length)}<span className="text-crimson">|</span></span>
    </>
  )
}

const years = (created) => {
  if (!created) return '...'
  const n = Math.floor((Date.now() - new Date(created)) / (365.25 * 864e5))
  return n < 1 ? '<1' : n
}

export default function Home({ config, github, contributions, presence, active }) {
  const stats = [
    ['git repos', github.user?.repos ?? '...'],
    ['years on github', years(github.user?.created)],
    config.contributionsApi
      ? ['commits and more this year', contributions ?? '...']
      : ['followers', github.user?.followers ?? '...'],
  ]

  return (
    <section id="home" className="section [--glow:#9d5cff]" aria-labelledby="home-title">
      <img src={config.art.hero} alt="c.c. looking out from behind her hair"
        className="hero-art absolute inset-0 size-full object-cover object-[78%_top]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30 min-[900px]:hidden" />
      <div className="relative w-full max-w-[34rem] self-end min-[900px]:self-center">
        <p className="font-display text-3xl sm:text-4xl">{config.welcome}</p>
        <h2 id="home-title" className="glow-text mt-2 min-h-[3.6em] font-display text-3xl leading-tight font-extrabold [--glow:#6d28d9] sm:text-5xl sm:min-h-[2.6em]">
          <Typewriter lines={config.bio} active={active} />
        </h2>
        <dl className="mt-5 grid grid-cols-3 gap-3">
          {stats.map(([label, value]) => (
            <div key={label} className="frame lift flex flex-col-reverse justify-center p-3 text-center">
              <dt className="text-sm leading-tight text-mute sm:text-base">{label}</dt>
              <dd className="glow-text font-display text-3xl font-extrabold sm:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
        <Presence presence={presence} className="mt-6 w-full sm:w-80" />
      </div>
    </section>
  )
}
