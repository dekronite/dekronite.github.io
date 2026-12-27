import { asset } from '../lib/asset.js'
export default function About({ config }) {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 min-[900px]:grid-cols-[2fr_3fr]">
        <div className="reveal flex justify-center">
          <img src={asset(config.art.about)} alt="lelouch in the zero cape, holding the mask"
            className="follow figure h-[38svh] w-auto object-contain min-[900px]:h-[76svh]" />
        </div>
        <div>
          <h2 id="about-title" className="reveal font-display text-5xl font-extrabold text-violet sm:text-6xl" style={{ '--i': 1 }}>about me</h2>
          <div className="mt-6 max-w-xl space-y-4 text-xl sm:text-2xl">
            {config.about.map((p, i) => <p key={p} className="reveal" style={{ '--i': i + 2 }}>{p}</p>)}
          </div>
          <ul className="mt-8 flex max-w-xl flex-wrap gap-x-5 gap-y-1 text-lg font-bold text-gold" aria-label="what i use">
            {config.stack.map((s, i) => <li key={s} className="reveal" style={{ '--i': 5 + i / 2 }}>{s}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
