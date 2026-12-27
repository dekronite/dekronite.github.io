import Icon from './Icon.jsx'

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export default function Player({ music }) {
  const { track, playing, time, volume } = music
  const button = 'flex size-9 items-center justify-center rounded-full hover:bg-paper/10'
  return (
    <aside aria-label="music player" className="frame !fixed right-3 bottom-3 left-3 z-40 px-4 py-3 [--glow:#d1143c] sm:left-auto sm:w-80">
      <div className="flex items-center gap-1">
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate font-display text-base">{track.title}</p>
          <p className="text-sm text-mute tabular-nums">{clock(time.now)} / {clock(time.total)}</p>
        </div>
        <button onClick={() => music.step(-1)} aria-label="previous track" className={button}><Icon name="prev" /></button>
        <button onClick={playing ? music.pause : music.play} aria-label={playing ? 'pause' : 'play'}
          className={`${button} border border-gold/60 text-gold`}>
          <Icon name={playing ? 'pause' : 'play'} />
        </button>
        <button onClick={() => music.step(1)} aria-label="next track" className={button}><Icon name="next" /></button>
      </div>
      <input type="range" aria-label="track position" min="0" max={time.total || 1} step="0.1" value={time.now}
        onChange={(e) => music.seek(Number(e.target.value))} className="block h-3 w-full accent-crimson" />
      <label className="hidden items-center gap-2 text-mute sm:flex">
        <Icon name="volume" className="size-3.5" />
        <input type="range" aria-label="volume" min="0" max="1" step="0.05" value={volume}
          onChange={(e) => music.setVolume(Number(e.target.value))} className="h-3 w-24 accent-gold" />
      </label>
    </aside>
  )
}
