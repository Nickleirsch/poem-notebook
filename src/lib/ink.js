import { useEffect, useMemo, useState } from 'react'
import { reducedMotion } from './motion'

// Pages are only "written" the first time they're opened in a session.
const seen = new Set()

// Turns a list of texts into staggered { d: delay, t: duration } steps.
// Empty strings are pauses (stanza breaks). Long pieces are compressed to `max` seconds.
function timeline(texts, { start = 0.55, perChar = 0.032, gap = 0.08, pause = 0.3, max = 7 } = {}) {
  let t = start
  const steps = texts.map((text) => {
    if (!text) {
      t += pause
      return null
    }
    const step = { d: t, t: Math.min(1.5, Math.max(0.3, text.length * perChar)) }
    t += step.t + gap
    return step
  })
  const k = t > max ? (max - start) / (t - start) : 1
  for (const s of steps) {
    if (!s) continue
    s.d = start + (s.d - start) * k
    s.t *= k
  }
  return { steps, total: start + (t - start) * k }
}

export function useInk(id, texts, still) {
  const [writing, setWriting] = useState(() => !still && !seen.has(id) && !reducedMotion())
  const { steps, total } = useMemo(() => timeline(texts), [texts])

  useEffect(() => {
    seen.add(id)
  }, [id])

  useEffect(() => {
    if (!writing) return
    const timer = setTimeout(() => setWriting(false), (total + 1) * 1000)
    return () => clearTimeout(timer)
  }, [writing, total])

  const at = (i) => (steps[i] ? { '--d': `${steps[i].d.toFixed(3)}s`, '--t': `${steps[i].t.toFixed(3)}s` } : undefined)

  return { writing, finish: () => setWriting(false), at, total }
}
