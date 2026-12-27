const dots = { online: 'bg-emerald-400', idle: 'bg-amber-400', dnd: 'bg-red-500', offline: 'bg-zinc-500' }

function describe(data) {
  if (!data) return { title: 'discord', text: 'presence unavailable right now' }
  const status = data.discord_status === 'dnd' ? 'do not disturb' : data.discord_status
  if (data.listening_to_spotify && data.spotify) {
    return { title: `listening to ${data.spotify.song}`, text: `by ${data.spotify.artist}`, image: data.spotify.album_art_url }
  }
  const game = data.activities?.find((a) => a.type === 0)
  if (game) return { title: `playing ${game.name}`, text: game.details || game.state || status }
  const custom = data.activities?.find((a) => a.type === 4)?.state
  return { title: status, text: custom || 'no current activity' }
}

export default function Presence({ presence, className = '' }) {
  const { title, text, image } = describe(presence.data)
  return (
    <div className={`frame flex items-center gap-3 px-4 py-3 [--glow:#5865f2] ${className}`} aria-label="current discord activity">
      {image
        ? <img src={image} alt="" className="size-12 rounded-xl" />
        : <span className={`size-3 shrink-0 rounded-full ${dots[presence.data?.discord_status] ?? 'bg-zinc-500'}`} />}
      {presence.loading
        ? <span className="skeleton h-5 w-40" />
        : (
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-semibold">{title}</span>
            <span className="block truncate text-base text-mute">{text}</span>
          </span>
        )}
    </div>
  )
}
