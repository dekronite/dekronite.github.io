import { asset } from '../lib/asset.js'
export default function About({ config }) {
  return (
    <section id="about" className="section [--glow:#9d5cff]" aria-labelledby="about-title">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 min-[900px]:grid-cols-[2fr_3fr]">
        <div className="flex justify-center">
          <img src={asset(config.art.about)} alt="lelouch in the zero cape, holding the mask"
            className="follow figure h-[38svh] w-auto object-contain min-[900px]:h-[76svh]" />
        </div>
        <div className="text-center">
          <h2 id="about-title" className="glow-text font-display text-4xl font-bold sm:text-5xl">about me</h2>
          <div className="mx-auto mt-6 max-w-xl space-y-4 text-xl sm:text-2xl">
            {config.about.map((p) => <p key={p}>{p}</p>)}
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-3" aria-label="what i use">
            {config.stack.map((s) => <li key={s} className="frame lift !rounded-full px-4 py-1">{s}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
