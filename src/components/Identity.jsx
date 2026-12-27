import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'

export function Avatar({ src, name, className }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <div role="img" aria-label={name} className={`flex items-center justify-center bg-plum font-display text-3xl text-gold ${className}`}>
        {name.slice(0, 1)}
      </div>
    )
  }
  return <img src={src} alt={name} onError={() => setFailed(true)} className={`object-cover ${className}`} />
}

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
    }, full ? 2200 : step.deleting ? 22 : 48)
    return () => clearTimeout(timer)
  }, [step, text, lines, still, active])

  if (still) return <ul>{lines.map((l) => <li key={l}>{l}</li>)}</ul>
  return (
    <p className="min-h-12">
      <span className="sr-only">{lines.join('. ')}</span>
      <span aria-hidden="true">{text.slice(0, step.length)}<span className="caret" /></span>
    </p>
  )
}

function useClock(timeZone) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(timer)
  }, [])
  try {
    return new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', timeZoneName: 'short' }).format(now)
  } catch {
    return ''
  }
}

const dots = { online: 'bg-emerald-400', idle: 'bg-amber-400', dnd: 'bg-red-500', offline: 'bg-zinc-500' }

export default function Identity({ config, presence, active }) {
  const time = useClock(config.timezone)
  const discord = presence.data?.discord_status
  const status = discord ? `${discord === 'dnd' ? 'do not disturb' : discord} on discord` : config.status

  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative">
        <Avatar src={config.avatarUrl} name={config.username}
          className="size-24 rounded-full ring-1 ring-gold/50 ring-offset-4 ring-offset-plum" />
        <span className={`absolute right-1 bottom-1 size-4 rounded-full ring-4 ring-plum ${dots[discord] ?? 'bg-lilac'}`} aria-hidden="true" />
      </div>
      <h1 className="mt-4 font-display text-5xl leading-none [text-shadow:0_0_28px_rgb(192_52_77/0.7)]">{config.username}</h1>
      <div className="mt-3 text-mute"><Typewriter lines={config.bio} active={active} /></div>
      <p className="text-sm text-lilac">{status}</p>
      <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-paper/10 px-3 py-1 text-sm text-mute tabular-nums">
        <Icon name="pin" className="size-3.5" />
        {config.location && <span>{config.location},</span>}
        <span>{time}</span>
      </p>
      <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-mute">
        {config.badges.map((b) => (
          <li key={b.label} className="flex items-center gap-1.5">
            <Icon name={b.icon} className="size-3.5 text-gold" />{b.label}
          </li>
        ))}
      </ul>
    </header>
  )
}
