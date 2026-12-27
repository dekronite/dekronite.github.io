import { useEffect, useState } from 'react'
import { useGithub } from '../hooks/useGithub.js'
import { Avatar } from './Identity.jsx'
import Icon from './Icon.jsx'

const languageColors = {
  C: '#8a8f98', 'C#': '#2ea043', 'C++': '#f34b7d', Rust: '#dea584', Shell: '#89e051', Nix: '#7e7eff',
  Python: '#4b8bbe', JavaScript: '#f1e05a', TypeScript: '#3178c6', Lua: '#5b6ee1', QML: '#44a51c',
  HTML: '#e34c26', CSS: '#8a63d2', Makefile: '#427819',
}
const colorOf = (l) => languageColors[l] ?? '#b79be0'

const date = (iso) => iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : ''

function pick(repos, featured, max) {
  const rank = (r) => {
    const i = featured.findIndex((f) => f.toLowerCase() === r.name.toLowerCase())
    return i === -1 ? featured.length : i
  }
  return repos
    .filter((r) => !r.fork || rank(r) < featured.length)
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, max)
}

function Contributions({ api, username }) {
  const [data, setData] = useState(undefined)

  useEffect(() => {
    let alive = true
    fetch(`${api}${encodeURIComponent(username)}?y=last`, { signal: AbortSignal.timeout(8000) })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => alive && setData(d))
      .catch(() => alive && setData(null))
    return () => { alive = false }
  }, [api, username])

  if (data === undefined) return <div className="skeleton h-20" aria-label="loading contributions" />
  if (!data?.contributions?.length) return <p className="text-sm text-mute">contribution graph unavailable right now.</p>

  // whole weeks only, so rows stay lined up with weekdays
  const all = data.contributions
  const offset = new Date(all[0].date).getUTCDay()
  const cells = [...Array(offset).fill(null), ...all]
  const recent = cells.slice(Math.max(0, Math.ceil(cells.length / 7) - 30) * 7)
  const shade = ['bg-paper/8', 'bg-crimson/30', 'bg-crimson/55', 'bg-crimson/80', 'bg-[#ff6b81]']

  return (
    <figure>
      <div className="grid grid-flow-col grid-rows-7 gap-[3px]" aria-hidden="true">
        {recent.map((d, i) => d
          ? <span key={d.date} title={`${d.count} on ${d.date}`} className={`aspect-square rounded-[2px] ${shade[d.level]}`} />
          : <span key={i} />)}
      </div>
      <figcaption className="mt-2 text-sm text-mute">
        {data.total?.lastYear ?? 0} contributions in the last year
      </figcaption>
    </figure>
  )
}

function Languages({ repos }) {
  const counts = {}
  for (const r of repos) if (r.language && !r.fork) counts[r.language] = (counts[r.language] ?? 0) + 1
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5)
  const total = top.reduce((n, [, c]) => n + c, 0)
  if (!total) return null
  return (
    <div>
      <div className="flex h-2 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
        {top.map(([l, c]) => <span key={l} style={{ width: `${(c / total) * 100}%`, background: colorOf(l) }} />)}
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-3 text-sm text-mute" aria-label="main language of my repositories">
        {top.map(([l, c]) => (
          <li key={l} className="flex items-center gap-1.5">
            <span className="size-2 rounded-full" style={{ background: colorOf(l) }} />{l} {Math.round((c / total) * 100)}%
          </li>
        ))}
      </ul>
    </div>
  )
}

function RepoCard({ repo }) {
  return (
    <li>
      <a href={repo.url} target="_blank" rel="noopener noreferrer"
        className="flex h-full flex-col gap-2 rounded-xl border border-paper/10 bg-ink/40 p-4 transition hover:-translate-y-0.5 hover:border-gold/50">
        <span className="flex items-center justify-between gap-2 font-semibold">
          <span className="truncate">{repo.name}</span>
          <Icon name="external" className="size-3.5 text-mute" />
        </span>
        <span className="line-clamp-2 flex-1 text-sm text-mute">{repo.description || 'no description yet'}</span>
        {repo.updated && (
          <>
            <span className="flex flex-wrap items-center gap-x-3 text-xs text-mute">
              {repo.language && (
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded-full" style={{ background: colorOf(repo.language) }} />{repo.language}
                </span>
              )}
              <span className="flex items-center gap-1"><Icon name="star" className="size-3" />{repo.stars}<span className="sr-only"> stars</span></span>
              <span className="flex items-center gap-1"><Icon name="fork" className="size-3" />{repo.forks}<span className="sr-only"> forks</span></span>
            </span>
            <span className="text-xs text-mute">updated {date(repo.updated)}</span>
          </>
        )}
      </a>
    </li>
  )
}

export default function Projects({ config }) {
  const name = config.githubUsername
  const { status, user, repos, limited, retry } = useGithub(name)
  const profile = `https://github.com/${name}`

  if (status === 'loading') {
    return (
      <div className="space-y-4" role="status">
        <span className="sr-only">loading github data</span>
        <div className="skeleton h-28" />
        <div className="grid gap-3 sm:grid-cols-2">
          {[0, 1, 2, 3].map((i) => <div key={i} className="skeleton h-32" />)}
        </div>
      </div>
    )
  }

  // with no data at all, still link to the featured repos
  const shown = repos.length
    ? pick(repos, config.featuredRepos, config.maxRepos)
    : config.featuredRepos.map((r) => ({ name: r, url: `${profile}/${r}`, description: 'details unavailable, open on github' }))

  return (
    <div className="space-y-5">
      {status !== 'ok' && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gold/30 bg-gold/10 px-3 py-2 text-sm" role="status">
          <span>
            {status === 'stale' ? 'github is unreachable, showing saved data.'
              : limited ? 'github rate limit reached, try again later.'
              : 'could not load github.'}
          </span>
          <button type="button" onClick={retry} className="cursor-pointer font-semibold text-gold underline underline-offset-4">try again</button>
        </div>
      )}

      <section aria-label="github profile" className="space-y-3">
        <a href={profile} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl">
          <Avatar src={user?.avatar ?? config.avatarUrl} name={name} className="size-12 rounded-xl" />
          <span className="min-w-0">
            <span className="flex items-center gap-1.5 font-semibold">{user?.name ?? name}<Icon name="external" className="size-3.5 text-mute" /></span>
            <span className="block text-sm text-mute">{user?.bio ?? `@${name}`}</span>
          </span>
        </a>
        {user && (
          <p className="flex gap-4 text-sm text-mute">
            <span><b className="text-paper">{user.followers}</b> followers</span>
            <span><b className="text-paper">{user.repos}</b> public repos</span>
            <span><b className="text-paper">{repos.reduce((n, r) => n + r.stars, 0)}</b> stars</span>
          </p>
        )}
        {config.contributionsApi && <Contributions api={config.contributionsApi} username={name} />}
        <Languages repos={repos} />
      </section>

      <ul className="grid gap-3 sm:grid-cols-2" aria-label="repositories">
        {shown.map((r) => <RepoCard key={r.name} repo={r} />)}
      </ul>
    </div>
  )
}
