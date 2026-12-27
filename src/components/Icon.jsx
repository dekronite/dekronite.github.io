import {
  ArrowUpRight, CaretLeft, CaretRight, Copy, GameController, GitFork,
  Pause, Play, SpeakerHigh, Star,
} from '@phosphor-icons/react'
import discord from '../icons/discord.svg'
import github from '../icons/github.svg'
import tiktok from '../icons/tiktok.svg'

const own = { discord, github, tiktok }

const icons = {
  copy: Copy, external: ArrowUpRight, left: CaretLeft, right: CaretRight,
  play: Play, pause: Pause, volume: SpeakerHigh, star: Star, fork: GitFork, game: GameController,
}

export default function Icon({ name, className = 'size-4' }) {
  if (own[name]) {
    const mask = `url("${own[name]}") center / contain no-repeat`
    return <span aria-hidden="true" className={`inline-block shrink-0 bg-current ${className}`} style={{ mask, WebkitMask: mask }} />
  }
  const Shape = icons[name]
  return <Shape weight="fill" className={`shrink-0 ${className}`} aria-hidden="true" focusable="false" />
}
