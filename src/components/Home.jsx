import { asset } from '../lib/asset.js'
import Presence from './Presence.jsx'

const years = (created) => {
  if (!created) return '...'
  const n = Math.floor((Date.now() - new Date(created)) / (365.25 * 864e5))
  return n < 1 ? '<1' : n
}

export default function Home({ config, github, contributions, presence }) {
  const stats = [
    ['git repos', github.user?.repos ?? '...'],
    ['years on github', years(github.user?.created)],
    config.contributionsApi
      ? ['commits and more this year', contributions ?? '...']
      : ['followers', github.user?.followers ?? '...'],
  ]

  return (
    <section id="home" className="section [--glow:#9d5cff]" aria-labelledby="home-title">
      <img src={asset(config.art.hero)} alt="c.c. looking out from behind her hair"
        className="hero-art absolute inset-0 size-full object-cover object-[78%_top]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30 min-[900px]:hidden" />
      <div className="relative w-full max-w-[34rem] self-end min-[900px]:self-center">
        <h2 id="home-title" className="glow-text font-display text-5xl font-bold sm:text-7xl">{config.welcome}</h2>
        <dl className="mt-8 grid grid-cols-3 gap-3">
          {stats.map(([label, value]) => (
            <div key={label} className="frame lift flex flex-col-reverse justify-center p-3 text-center">
              <dt className="text-sm leading-tight text-mute sm:text-base">{label}</dt>
              <dd className="glow-text font-display text-3xl font-bold sm:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
        <Presence presence={presence} className="mt-6 w-full sm:w-80" />
      </div>
    </section>
  )
}
