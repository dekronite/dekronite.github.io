import { asset } from '../lib/asset.js'
import Avatar from './Avatar.jsx'
import Icon from './Icon.jsx'
import Presence from './Presence.jsx'

function Tile({ icon, label, url, glow, onCopy, copy }) {
  const body = (
    <>
      <Icon name={icon} className="size-9" />
      <span className="text-base">{label}</span>
    </>
  )
  const shape = 'frame flex h-24 w-full flex-col items-center justify-center gap-1'
  return (
    <li className="relative" style={{ '--glow': glow }}>
      {url
        ? <a href={url} target="_blank" rel="noopener noreferrer" className={`${shape} lift`}>{body}</a>
        : <span className={`${shape} opacity-60`}>{body}<span className="text-sm text-mute">not linked yet</span></span>}
      {copy && (
        <button onClick={() => onCopy(copy)} aria-label={`copy ${label}`} title={`copy ${label}`}
          className="absolute top-2 right-2 z-10 rounded-full p-1.5 text-mute hover:bg-paper/10 hover:text-paper">
          <Icon name="copy" className="size-3.5" />
        </button>
      )}
    </li>
  )
}

export default function Contact({ config, presence, onCopy }) {
  const discord = `https://discord.com/users/${config.discordId}`
  const github = `https://github.com/${config.githubUsername}`
  const user = presence.data?.discord_user
  const avatar = user?.avatar
    ? `https://cdn.discordapp.com/avatars/${config.discordId}/${user.avatar}.png?size=256`
    : config.avatarUrl

  return (
    <section id="contact" className="section [--glow:#d1143c]" aria-labelledby="contact-title">
      <img src={asset(config.art.contact)} alt="c.c. and lelouch lying together, his mask beside them" loading="lazy"
        className="absolute inset-0 size-full scale-110 object-cover object-[35%_center] [translate:calc(var(--mx,0)*-22px)_calc(var(--my,0)*-14px)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(0_0_0/0.25),rgb(0_0_0/0.75))]" />
      <div className="relative mx-auto flex w-full max-w-md flex-col items-center gap-4 self-end">
        <h2 id="contact-title" className="sr-only">contact</h2>
        <Avatar src={avatar} name={config.username} className="size-28 rounded-full border-2 border-gold shadow-[0_0_40px_var(--glow)]" />
        <p className="glow-text font-display text-2xl [--glow:#000]">{user?.global_name || config.username}</p>
        <Presence presence={presence} className="w-full" />
        <ul className="grid w-full grid-cols-3 gap-3">
          <Tile icon="discord" label="discord" url={discord} glow="#5865f2" onCopy={onCopy} copy={config.discordHandle || discord} />
          <Tile icon="tiktok" label="tiktok" url={config.tiktokUrl} glow="#d1143c" />
          <Tile icon="github" label="github" url={github} glow="#9d5cff" onCopy={onCopy} copy={config.githubUsername} />
        </ul>
      </div>
    </section>
  )
}
