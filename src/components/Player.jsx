import Icon from './Icon.jsx'

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

const embed = (url) =>
  `https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&auto_play=false&show_artwork=false&visual=false`

export default function Player({ music, track }) {
  const { status, playing, blocked, time, volume } = music
  return (
    <aside aria-label="music player" className="frame !fixed right-3 bottom-3 left-3 z-40 px-4 py-3 [--glow:#d1143c] sm:left-auto sm:w-80">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate font-display text-base">{track.title}</p>
          <p className="truncate text-sm text-mute">
            {track.artist}, on{' '}
            <a href={track.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-paper">soundcloud</a>
          </p>
        </div>
        <button onClick={playing ? music.pause : music.play} disabled={status === 'error'} aria-label={playing ? 'pause' : 'play'}
          className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold hover:bg-paper/10 disabled:opacity-40">
          <Icon name={playing ? 'pause' : 'play'} />
        </button>
      </div>
      {status === 'error'
        ? <p role="status" className="text-sm text-gold">soundcloud did not load. open the link above.</p>
        : (
          <div className="flex items-center gap-2 text-sm text-mute tabular-nums">
            <span>{clock(time.now)}</span>
            <input type="range" aria-label="track position" min="0" max={time.total || 1} step="1" value={time.now}
              onChange={(e) => music.seek(Number(e.target.value))} className="h-3 min-w-0 flex-1 accent-crimson" />
            <span>{clock(time.total)}</span>
          </div>
        )}
      <label className="hidden items-center gap-2 text-mute sm:flex">
        <Icon name="volume" className="size-3.5" />
        <input type="range" aria-label="volume" min="0" max="1" step="0.05" value={volume}
          onChange={(e) => music.setVolume(Number(e.target.value))} className="h-3 w-24 accent-gold" />
      </label>
      {/* must stay in the page to play. only shown if the browser wants a tap on it */}
      <iframe ref={music.frame} title="soundcloud player" src={embed(track.url)} allow="autoplay" tabIndex={blocked ? 0 : -1}
        className={blocked ? 'mt-2 h-20 w-full rounded-xl' : 'pointer-events-none absolute size-px opacity-0'} />
    </aside>
  )
}
