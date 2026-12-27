import { asset } from '../lib/asset.js'
import Avatar from './Avatar.jsx'
import Icon from './Icon.jsx'
import Presence, { StatusIcon } from './Presence.jsx'

function Tile({ icon, label, url, onCopy, copy }) {
  return (
    <li className="flex flex-col items-center gap-1">
      <a href={url} target="_blank" rel="noopener noreferrer" className="frame lift flex size-20 flex-col items-center justify-center !rounded-full">
        <Icon name={icon} className="size-9" />
        <span className="sr-only">{label}</span>
      </a>
      <span className="text-sm font-bold">{label}</span>
      {copy && (
        <button onClick={() => onCopy(copy)} aria-label={`copy ${label}`} title={`copy ${label}`}
          className="rounded-full px-3 text-sm text-mute hover:text-paper">
          copy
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
    <section id="contact" className="section" aria-labelledby="contact-title">
      <img src={asset(config.art.contact)} alt="c.c. and lelouch lying together, his mask beside them" loading="lazy"
        className="absolute inset-0 size-full object-cover object-[35%_center]" />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative mx-auto flex w-full max-w-md flex-col items-center gap-4">
        <h2 id="contact-title" className="sr-only">contact</h2>
        <div className="reveal relative">
          <Avatar src={avatar} name={config.username} className="size-24 rounded-full border-2 border-gold" />
          <span className="absolute right-0 bottom-0 rounded-full bg-black p-1"><StatusIcon status={presence.data?.discord_status} className="size-5" /></span>
        </div>
        <p className="reveal font-display text-3xl font-extrabold" style={{ '--i': 1 }}>{user?.global_name || config.username}</p>
        <div className="reveal w-full" style={{ '--i': 2 }}>
          <Presence presence={presence} className="max-h-[28svh] w-full" />
        </div>
        <ul className="reveal flex items-start justify-center gap-8" style={{ '--i': 3 }}>
          <Tile icon="discord" label="discord" url={discord} onCopy={onCopy} copy={config.discordHandle || discord} />
          <Tile icon="tiktok" label="tiktok" url={config.tiktokUrl} />
          <Tile icon="github" label="github" url={github} onCopy={onCopy} copy={config.githubUsername} />
        </ul>
      </div>
    </section>
  )
}
