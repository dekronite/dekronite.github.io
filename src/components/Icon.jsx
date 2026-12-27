import {
  ArrowUpRight, CaretLeft, CaretRight, Copy, DiscordLogo, GitFork, GithubLogo,
  Pause, Play, SkipBack, SkipForward, SpeakerHigh, Star, TiktokLogo,
} from '@phosphor-icons/react'

const icons = {
  discord: DiscordLogo, github: GithubLogo, tiktok: TiktokLogo,
  copy: Copy, external: ArrowUpRight, left: CaretLeft, right: CaretRight,
  play: Play, pause: Pause, prev: SkipBack, next: SkipForward,
  volume: SpeakerHigh, star: Star, fork: GitFork,
}

export default function Icon({ name, className = 'size-4' }) {
  const Shape = icons[name]
  return <Shape weight="fill" className={`shrink-0 ${className}`} aria-hidden="true" focusable="false" />
}
