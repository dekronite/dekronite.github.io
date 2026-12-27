import { siDiscord, siGithub } from 'simple-icons'

const brands = { github: siGithub.path, discord: siDiscord.path }

const lines = {
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5',
  terminal: 'M4 6l6 6-6 6M13 18h7',
  branch: 'M7 4v16M7 14c6 0 10-2 10-7M7 4h.01M7 20h.01M17 6h.01',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  external: 'M8 16L18 6M10 6h8v8',
  pin: 'M12 21s-6-5.500-6-11a6 6 0 1112 0c0 5.500-6 11-6 11zM12 10h.01',
  volume: 'M4 9h4l5-4v14l-5-4H4zM17 9a4 4 0 010 6M19.5 6.500a8 8 0 010 11',
  muted: 'M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6',
  star: 'M12 4l2.500 5 5.500.8-4 3.900 1 5.500-5-2.600-5 2.600 1-5.500-4-3.900 5.500-.8z',
  fork: 'M7 4v4c0 3 5 3 5 6v6M17 4v4c0 3-5 3-5 6',
}

export default function Icon({ name, className = 'size-4' }) {
  const brand = brands[name]
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden="true" focusable="false"
      fill={brand ? 'currentColor' : 'none'} stroke={brand ? 'none' : 'currentColor'}
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={brand || lines[name] || lines.globe} />
    </svg>
  )
}
