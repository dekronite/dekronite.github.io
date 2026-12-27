// renders a short original loop to a wav url, so the player works with no audio files
const RATE = 22050
const BAR = 6
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12)

function voice(ctx, out, { midi, start, length, type, level, attack }) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.value = hz(midi)
  gain.gain.setValueAtTime(0, start)
  gain.gain.linearRampToValueAtTime(level, start + attack)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length)
  osc.connect(gain).connect(out)
  osc.start(start)
  osc.stop(start + length)
}

function toWav(samples) {
  const view = new DataView(new ArrayBuffer(44 + samples.length * 2))
  const text = (at, s) => [...s].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)))
  text(0, 'RIFF'); view.setUint32(4, 36 + samples.length * 2, true); text(8, 'WAVEfmt ')
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true)
  view.setUint32(24, RATE, true); view.setUint32(28, RATE * 2, true)
  view.setUint16(32, 2, true); view.setUint16(34, 16, true)
  text(36, 'data'); view.setUint32(40, samples.length * 2, true)
  samples.forEach((s, i) => view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s)) * 32767, true))
  return URL.createObjectURL(new Blob([view], { type: 'audio/wav' }))
}

export async function renderLoop(chords) {
  const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext
  const ctx = new Offline(1, RATE * BAR * chords.length, RATE)
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 1400
  filter.connect(ctx.destination)

  chords.forEach((chord, bar) => {
    const at = bar * BAR
    for (const midi of chord) voice(ctx, filter, { midi, start: at, length: BAR, type: 'triangle', level: 0.09, attack: 1.4 })
    voice(ctx, filter, { midi: chord[0] - 12, start: at, length: BAR, type: 'sine', level: 0.2, attack: 0.3 })
    for (let i = 0; i < 8; i++) {
      const start = at + i * (BAR / 8)
      voice(ctx, filter, { midi: chord[[0, 1, 2, 3, 2, 1, 3, 2][i]] + 12, start, length: Math.min(1.6, at + BAR - start), type: 'sine', level: 0.1, attack: 0.02 })
    }
  })

  const buffer = await ctx.startRendering()
  return toWav(buffer.getChannelData(0))
}
