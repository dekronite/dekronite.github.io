import { useEffect, useState } from 'react'

const TTL = 30 * 60 * 1000

const readCache = (key) => {
  try { return JSON.parse(localStorage.getItem(key)) } catch { return null }
}

async function get(url) {
  const res = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' },
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) {
    const error = new Error(`github ${res.status}`)
    error.limited = res.headers.get('x-ratelimit-remaining') === '0' || res.status === 429
    throw error
  }
  return res.json()
}

// status: loading, ok, stale (old cache), error
export function useGithub(username) {
  const key = `github:v2:${username}`
  const [state, setState] = useState(() => {
    const cached = readCache(key)
    return cached && Date.now() - cached.at < TTL
      ? { status: 'ok', ...cached }
      : { status: 'loading', user: null, repos: [] }
  })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (state.status !== 'loading') return
    let alive = true
    const base = `https://api.github.com/users/${encodeURIComponent(username)}`
    Promise.all([get(base), get(`${base}/repos?per_page=100&sort=updated`)])
      .then(([u, r]) => {
        const data = {
          at: Date.now(),
          user: { avatar: u.avatar_url, name: u.name || u.login, bio: u.bio, followers: u.followers, repos: u.public_repos, created: u.created_at },
          repos: r.map((x) => ({
            name: x.name, url: x.html_url, description: x.description, language: x.language,
            stars: x.stargazers_count, forks: x.forks_count, fork: x.fork, updated: x.pushed_at,
          })),
        }
        try { localStorage.setItem(key, JSON.stringify(data)) } catch { /* storage full or blocked */ }
        if (alive) setState({ status: 'ok', ...data })
      })
      .catch((error) => {
        if (!alive) return
        const old = readCache(key)
        setState(old
          ? { status: 'stale', ...old }
          : { status: 'error', limited: error.limited, user: null, repos: [] })
      })
    return () => { alive = false }
  }, [username, key, attempt, state.status])

  const retry = () => {
    setState({ status: 'loading', user: null, repos: [] })
    setAttempt((n) => n + 1)
  }

  return { ...state, retry }
}
