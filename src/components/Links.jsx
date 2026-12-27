import Icon from './Icon.jsx'

export function CopyButton({ text, label, onCopy }) {
  return (
    <button type="button" onClick={() => onCopy(text)} aria-label={`copy ${label}`} title={`copy ${label}`}
      className="flex size-10 cursor-pointer items-center justify-center rounded-lg text-mute hover:bg-paper/10 hover:text-paper">
      <Icon name="copy" />
    </button>
  )
}

const activityText = (data) => {
  if (!data) return 'presence unavailable right now'
  if (data.listening_to_spotify && data.spotify) return `listening to ${data.spotify.song} by ${data.spotify.artist}`
  const game = data.activities?.find((a) => a.type === 0)
  if (game) return `playing ${game.name}`
  return data.activities?.find((a) => a.type === 4)?.state || 'not doing anything public'
}

export function Discord({ config, presence, onCopy }) {
  const url = `https://discord.com/users/${config.discordId}`
  return (
    <section aria-label="discord" className="rounded-2xl border border-[#5865f2]/35 bg-[#5865f2]/10 p-3">
      <div className="flex items-center gap-2">
        <a href={url} target="_blank" rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#4752c4] px-4 py-2.5 font-semibold text-white hover:bg-[#5865f2]">
          <Icon name="discord" className="size-5" />message on discord
          <Icon name="external" className="size-3.5" />
        </a>
        <CopyButton onCopy={onCopy} text={config.discordHandle || url}
          label={config.discordHandle ? 'discord handle' : 'discord profile link'} />
      </div>
      {/* live presence slot, filled by lanyard */}
      <div className="mt-2 px-1 text-sm text-mute" aria-live="polite">
        <span className="text-paper">discord presence: </span>
        {presence.loading
          ? <span className="skeleton inline-block h-3 w-32 align-middle" />
          : activityText(presence.data)}
      </div>
    </section>
  )
}

export default function Links({ links, onCopy }) {
  return (
    <ul className="divide-y divide-paper/10">
      {links.map((link) => {
        const web = link.url.startsWith('http')
        return (
          <li key={link.url} className="flex items-center gap-1">
            <a href={link.url} {...(web && { target: '_blank', rel: 'noopener noreferrer' })}
              className="group flex min-w-0 flex-1 items-center gap-3 rounded-xl px-2 py-3 transition hover:-translate-y-0.5 hover:bg-paper/5">
              <Icon name={link.icon} className="size-5 text-gold" />
              <span className="font-semibold">{link.label}</span>
              <span className="truncate text-sm text-mute">{link.detail}</span>
              {web && <Icon name="external" className="ml-auto size-3.5 text-mute group-hover:text-paper" />}
              {web && <span className="sr-only">(opens in a new tab)</span>}
            </a>
            {link.copy && <CopyButton text={link.copy} label={link.label} onCopy={onCopy} />}
          </li>
        )
      })}
    </ul>
  )
}
