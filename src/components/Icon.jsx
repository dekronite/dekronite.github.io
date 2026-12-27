import { siDiscord, siGithub, siTiktok } from 'simple-icons'

const brands = { github: siGithub.path, discord: siDiscord.path, tiktok: siTiktok.path }

const lines = {
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  external: 'M8 16L18 6M10 6h8v8',
  play: 'M8 5l11 7-11 7z',
  pause: 'M8 5v14M16 5v14',
  prev: 'M18 5l-9 7 9 7zM6 5v14',
  next: 'M6 5l9 7-9 7zM18 5v14',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  volume: 'M4 9h4l5-4v14l-5-4H4zM17 9a4 4 0 010 6',
  star: 'M12 4l2.500 5 5.500.8-4 3.900 1 5.500-5-2.600-5 2.600 1-5.500-4-3.900 5.500-.8z',
  fork: 'M7 4v4c0 3 5 3 5 6v6M17 4v4c0 3-5 3-5 6',
}

export default function Icon({ name, className = 'size-4' }) {
  const brand = brands[name]
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden="true" focusable="false"
      fill={brand ? 'currentColor' : 'none'} stroke={brand ? 'none' : 'currentColor'}
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={brand || lines[name]} />
    </svg>
  )
}
