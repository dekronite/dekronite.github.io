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
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30 min-[900px]:hidden" />
      <div className="relative w-full max-w-[34rem] self-end min-[900px]:self-center">
        <h2 id="home-title" className="font-display text-5xl font-bold sm:text-7xl">{config.welcome}</h2>
        <ul className="mt-8 grid grid-cols-3 gap-3">
          {stats.map(([label, value, url]) => (
            <li key={label}>
              <a href={url} target="_blank" rel="noopener noreferrer" className="frame lift flex h-full flex-col justify-center p-3 text-center">
                <span className="font-display text-3xl font-bold sm:text-4xl">{value}</span>
                <span className="text-sm leading-tight text-mute sm:text-base">{label}</span>
              </a>
            </li>
          ))}
        </ul>
        <Presence presence={presence} className="mt-6 w-full sm:w-80" />
      </div>
    </section>
  )
}
