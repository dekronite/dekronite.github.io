import { asset } from '../lib/asset.js'
import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'

const colors = {
  C: '#8a8f98', 'C#': '#2ea043', 'C++': '#f34b7d', Rust: '#dea584', Shell: '#89e051', Nix: '#7e7eff',
  Python: '#4b8bbe', JavaScript: '#f1e05a', TypeScript: '#3178c6', Lua: '#5b6ee1', QML: '#44a51c',
  HTML: '#e34c26', CSS: '#8a63d2',
}
const colorOf = (l) => colors[l] ?? '#9d5cff'
const date = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

function pick(repos, featured, max) {
  const rank = (r) => {
    const i = featured.findIndex((f) => f.toLowerCase() === r.name.toLowerCase())
    return i === -1 ? featured.length : i
  }
  return repos.filter((r) => !r.fork || rank(r) < featured.length).sort((a, b) => rank(a) - rank(b)).slice(0, max)
}

function Repos({ repos }) {
  const track = useRef(null)
  const [at, setAt] = useState(0)
  const go = (by) => track.current.scrollBy({ left: by * track.current.clientWidth })

  return (
    <div className="frame flex h-64 min-w-0 flex-col" aria-label="repositories" role="group">
      <ul ref={track} tabIndex={0} aria-label="repository cards, scroll sideways"
        onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="hide-scrollbar flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto scroll-smooth">
        {repos.map((r) => (
          <li key={r.name} className="w-full shrink-0 snap-start">
            <a href={r.url} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col gap-2 p-4">
              <span className="flex items-center justify-between gap-2 font-display text-xl">
                <span className="truncate">{r.name}</span><Icon name="external" />
              </span>
              <span className="line-clamp-3 flex-1 text-mute">{r.description || 'no description yet'}</span>
              {r.updated && (
                <span className="text-base text-mute">
                  <span className="flex flex-wrap items-center gap-x-3">
                    {r.language && (
                      <span className="flex items-center gap-1"><span className="size-2 rounded-full" style={{ background: colorOf(r.language) }} />{r.language}</span>
                    )}
                    <span className="flex items-center gap-1"><Icon name="star" className="size-3" />{r.stars}<span className="sr-only"> stars</span></span>
                    <span className="flex items-center gap-1"><Icon name="fork" className="size-3" />{r.forks}<span className="sr-only"> forks</span></span>
                  </span>
                  updated {date(r.updated)}
                </span>
              )}
            </a>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between border-t border-gold/20 px-2 py-1">
        <button onClick={() => go(-1)} disabled={at === 0} aria-label="previous repository" className="p-2 text-gold disabled:opacity-30"><Icon name="left" /></button>
        <span className="text-base text-mute">{repos.length ? at + 1 : 0} of {repos.length}</span>
        <button onClick={() => go(1)} disabled={at >= repos.length - 1} aria-label="next repository" className="p-2 text-gold disabled:opacity-30"><Icon name="right" /></button>
      </div>
    </div>
  )
}

function Numbers({ github, contributions, profile }) {
  const rows = [
    ['followers', github.user?.followers],
    ['public repos', github.user?.repos],
    ['stars', github.user ? github.repos.reduce((n, r) => n + r.stars, 0) : undefined],
    ['this year', contributions],
  ]
  return (
    <a href={profile} target="_blank" rel="noopener noreferrer" className="frame lift flex h-full flex-col p-4 sm:h-64">
      <h3 className="font-display text-xl">stats</h3>
      <dl className="mt-2 flex flex-1 flex-col justify-around">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between border-b border-paper/10">
            <dt className="text-mute">{label}</dt>
            <dd className="font-display text-2xl">{value ?? '...'}</dd>
          </div>
        ))}
      </dl>
    </a>
  )
}

function Languages({ repos, profile }) {
  const counts = {}
  for (const r of repos) if (r.language && !r.fork) counts[r.language] = (counts[r.language] ?? 0) + 1
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 4)
  const total = top.reduce((n, [, c]) => n + c, 0)
  return (
    <a href={`${profile}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="frame lift flex h-full flex-col p-4 sm:h-64">
      <h3 className="font-display text-xl">languages</h3>
      {!total && <p className="mt-3 text-mute">no language data yet</p>}
      <ul className="mt-2 flex flex-1 flex-col justify-around">
        {top.map(([l, c]) => (
          <li key={l}>
            <span className="flex justify-between text-base"><span>{l}</span><span className="text-mute">{Math.round((c / total) * 100)}%</span></span>
            <span className="block h-1.5 rounded-full bg-paper/10">
              <span className="block h-full rounded-full" style={{ width: `${(c / total) * 100}%`, background: colorOf(l) }} />
            </span>
          </li>
        ))}
      </ul>
    </a>
  )
}

const blacken = (svg) => svg.replaceAll('#140a1e', '#000000').replaceAll('#221530', '#141414')

function Snake({ url, username }) {
  const [src, setSrc] = useState('')

  useEffect(() => {
    let alive = true
    const load = (from) => fetch(from).then((r) => (r.ok ? r.text() : Promise.reject()))
    load(url || asset('/snake.svg'))
      .catch(() => load(asset('/snake.svg')))
      .then((svg) => alive && setSrc(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(blacken(svg))}`))
      .catch(() => {})
    return () => { alive = false }
  }, [url])

  return (
    <a href={`https://github.com/${username}`} target="_blank" rel="noopener noreferrer" className="frame lift mt-5 block p-3">
      {src
        ? <img src={src} width="748" height="104" alt="snake eating my contribution graph" className="h-auto w-full" />
        : <span className="block aspect-[748/104]" />}
    </a>
  )
}

export default function Projects({ config, github, contributions }) {
  const { status, repos, limited, retry } = github
  const profile = `https://github.com/${config.githubUsername}`
  const shown = repos.length
    ? pick(repos, config.featuredRepos, config.maxRepos)
    : config.featuredRepos.map((r) => ({ name: r, url: `${profile}/${r}`, description: 'details unavailable, open on github' }))

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 min-[900px]:grid-cols-[2.2fr_1fr]">
        <div className="min-w-0">
          <h2 id="projects-title" className="reveal mb-5 font-display text-4xl font-extrabold sm:text-6xl">projects</h2>
          {status !== 'ok' && status !== 'loading' && (
            <p role="status" className="mb-3 text-gold">
              {status === 'stale' ? 'github is unreachable, showing saved data. ' : limited ? 'github rate limit reached. ' : 'could not load github. '}
              <button onClick={retry} className="underline underline-offset-4">try again</button>
            </p>
          )}
          <div className="reveal grid grid-cols-1 gap-6 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]" style={{ '--i': 1 }}>
            {status === 'loading' ? <div className="skeleton h-64" role="status" aria-label="loading repositories" /> : <Repos repos={shown} />}
            <Numbers github={github} contributions={contributions} profile={profile} />
            <Languages repos={repos} profile={profile} />
          </div>
          <div className="reveal" style={{ '--i': 2 }}>
            <Snake url={config.snakeUrl} username={config.githubUsername} />
          </div>
        </div>
        <div className="reveal flex justify-center" style={{ '--i': 3 }}>
          <img src={asset(config.art.projects)} alt="c.c. standing with one arm across her waist" loading="lazy"
            className="follow figure h-[44svh] w-auto object-contain min-[900px]:h-[72svh]" />
        </div>
      </div>
    </section>
  )
}
