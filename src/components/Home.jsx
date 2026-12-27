import { asset } from '../lib/asset.js'
import Presence from './Presence.jsx'

const years = (created) => {
  if (!created) return '...'
  const n = Math.floor((Date.now() - new Date(created)) / (365.25 * 864e5))
  return n < 1 ? '<1' : n
}

export default function Home({ config, github, contributions, presence }) {
  const profile = `https://github.com/${config.githubUsername}`
  const stats = [
    ['git repos', github.user?.repos ?? '...', `${profile}?tab=repositories`],
    ['years on github', years(github.user?.created), profile],
    config.contributionsApi
      ? ['commits and more this year', contributions ?? '...', profile]
      : ['followers', github.user?.followers ?? '...', `${profile}?tab=followers`],
  ]

  return (
    <section id="home" className="section" aria-labelledby="home-title">
      <img src={asset(config.art.hero)} alt="c.c. looking out from behind her hair"
        className="absolute inset-0 size-full object-cover object-[78%_top]" />
      <div className="absolute inset-0 bg-black/65 min-[900px]:hidden" />
      <div className="relative w-full max-w-[34rem] self-end min-[900px]:self-center">
        <h2 id="home-title" className="reveal font-display text-6xl font-extrabold sm:text-8xl">{config.welcome}</h2>
        <ul className="reveal mt-5 flex items-start gap-7" style={{ '--i': 1 }}>
          {stats.map(([label, value, url]) => (
            <li key={label}>
              <a href={url} target="_blank" rel="noopener noreferrer" className="press block">
                <span className="block text-4xl font-extrabold text-lime">{value}</span>
                <span className="block max-w-32 text-sm leading-tight text-paper">{label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="reveal mt-7" style={{ '--i': 2 }}>
          <Presence presence={presence} className="max-h-[36svh] w-full sm:w-96" />
        </div>
      </div>
    </section>
  )
}
