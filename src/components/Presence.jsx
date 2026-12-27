import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'

const names = { online: 'online', idle: 'idle', dnd: 'do not disturb', offline: 'offline' }
const verbs = { 0: 'playing', 1: 'streaming', 2: 'listening to', 3: 'watching', 5: 'competing in' }

export function StatusIcon({ status = 'offline', className = 'size-4' }) {
  return (
    <svg viewBox="0 0 16 16" role="img" aria-label={names[status]} className={`shrink-0 ${className}`}>
      {status === 'online' && <circle cx="8" cy="8" r="7" fill="#3ba55d" />}
      {status === 'idle' && <path d="M7 1a7 7 0 1 0 8 8A5.500 5.500 0 0 1 7 1z" fill="#faa81a" />}
      {status === 'dnd' && (
        <>
          <circle cx="8" cy="8" r="7" fill="#ed4245" />
          <rect x="4" y="6.750" width="8" height="2.500" rx="1.250" fill="#000" />
        </>
      )}
      {status === 'offline' && <circle cx="8" cy="8" r="5.500" fill="none" stroke="#80848e" strokeWidth="3" />}
    </svg>
  )
}

function imageUrl(key, appId) {
  if (!key) return null
  if (key.startsWith('mp:')) return `https://media.discordapp.net/${key.slice(3)}`
  if (key.startsWith('spotify:')) return `https://i.scdn.co/image/${key.slice(8)}`
  if (key.startsWith('https://')) return key
  return appId ? `https://cdn.discordapp.com/app-assets/${appId}/${key}.png` : null
}

function Art({ large, small, largeText, smallText }) {
  const [failed, setFailed] = useState('')
  return (
    <span className="relative size-14 shrink-0">
      {large && failed !== large
        ? <img src={large} alt={largeText || ''} title={largeText} onError={() => setFailed(large)} className="size-14 rounded-xl object-cover" />
        : <span className="flex size-14 items-center justify-center rounded-xl bg-paper/10"><Icon name="game" className="size-7" /></span>}
      {small && <img src={small} alt={smallText || ''} title={smallText} onError={(e) => { e.currentTarget.hidden = true }} className="absolute -right-1 -bottom-1 size-6 rounded-full border-2 border-[#15101c]" />}
    </span>
  )
}

const clock = (ms) => {
  const s = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const rest = `${String(m).padStart(h ? 2 : 1, '0')}:${String(s % 60).padStart(2, '0')}`
  return h ? `${h}:${rest}` : rest
}

function Timing({ start, end, now }) {
  if (start && end) {
    const done = Math.min(1, Math.max(0, (now - start) / (end - start)))
    return (
      <span className="mt-1 flex items-center gap-2 text-xs text-mute tabular-nums">
        {clock(Math.min(now, end) - start)}
        <span className="h-1 flex-1 overflow-hidden rounded-full bg-paper/15"><span className="block h-full bg-lime" style={{ width: `${done * 100}%` }} /></span>
        {clock(end - start)}
      </span>
    )
  }
  if (start) return <span className="block text-sm text-lime tabular-nums">{clock(now - start)} elapsed</span>
  if (end) return <span className="block text-sm text-lime tabular-nums">{clock(end - now)} left</span>
  return null
}

function Row({ art, kind, title, lines, times, now }) {
  return (
    <li className="flex gap-3">
      <Art {...art} />
      <span className="min-w-0 flex-1 leading-snug">
        <span className="block text-xs text-mute">{kind}</span>
        <span className="block font-bold break-words">{title}</span>
        {lines.filter(Boolean).map((line, i) => <span key={i} className="block text-sm break-words text-mute">{line}</span>)}
        <Timing start={times?.start} end={times?.end} now={now} />
      </span>
    </li>
  )
}

function useNow() {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])
  return now
}

function Emoji({ emoji }) {
  if (!emoji) return null
  if (!emoji.id) return <span>{emoji.name} </span>
  return <img src={`https://cdn.discordapp.com/emojis/${emoji.id}.${emoji.animated ? 'gif' : 'png'}`} alt={emoji.name} className="mr-1 inline size-5" />
}

export default function Presence({ presence, className = '' }) {
  const now = useNow()
  const { data, loading } = presence
  const status = data?.discord_status
  const spotify = data?.listening_to_spotify ? data.spotify : null
  const custom = data?.activities?.find((a) => a.type === 4)
  const activities = data?.activities?.filter((a) => a.type !== 4 && !(spotify && a.type === 2 && a.name === 'Spotify')) ?? []

  return (
    <div className={`frame flex flex-col gap-3 overflow-y-auto px-4 py-3 ${className}`} aria-label="current discord activity">
      {loading && <span className="skeleton h-10 w-full" />}
      {!loading && !data && <p className="text-mute">discord presence unavailable right now</p>}
      {data && (
        <>
          <p className="flex items-center gap-2 font-bold"><StatusIcon status={status} />{names[status]}</p>
          {custom && (custom.state || custom.emoji) && <p className="break-words"><Emoji emoji={custom.emoji} />{custom.state}</p>}
          {!spotify && !activities.length && <p className="text-mute">no current activity</p>}
          <ul className="flex flex-col gap-3">
            {spotify && (
              <Row kind="listening to spotify" title={spotify.song} lines={[spotify.artist, spotify.album]}
                art={{ large: spotify.album_art_url, largeText: spotify.album }} times={spotify.timestamps} now={now} />
            )}
            {activities.map((a, i) => (
              <Row key={`${a.id}-${i}`} kind={verbs[a.type] ?? 'doing'} title={a.name}
                lines={[a.details, a.state, a.assets?.large_text]}
                art={{
                  large: imageUrl(a.assets?.large_image, a.application_id),
                  small: imageUrl(a.assets?.small_image, a.application_id),
                  largeText: a.assets?.large_text,
                  smallText: a.assets?.small_text,
                }}
                times={a.timestamps} now={now} />
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
