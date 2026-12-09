import { useEffect, useState } from 'react'

/** Prev / next / play controls for step-through visualizers. Returns the current step index. */
export function useStepper(count: number, resetKey: unknown) {
  const [step, setStep] = useState(count - 1)
  const [playing, setPlaying] = useState(false)
  const [lastKey, setLastKey] = useState(resetKey)
  if (lastKey !== resetKey) {
    // Input changed: show the finished result again.
    setLastKey(resetKey)
    setStep(count - 1)
    setPlaying(false)
  }
  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => {
      setStep((s) => {
        if (s >= count - 1) {
          setPlaying(false)
          return s
        }
        return s + 1
      })
    }, 700)
    return () => clearInterval(id)
  }, [playing, count])
  const controls = (
    <div className="stepper">
      <button type="button" className="btn small" onClick={() => { setPlaying(false); setStep(0) }} disabled={step <= 0}>
        ⏮
      </button>
      <button type="button" className="btn small" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step <= 0}>
        ◀ Prev
      </button>
      <button
        type="button"
        className="btn small"
        onClick={() => {
          if (step >= count - 1) setStep(0)
          setPlaying((p) => !p)
        }}
      >
        {playing ? '❚❚ Pause' : '▶ Play'}
      </button>
      <button type="button" className="btn small" onClick={() => setStep((s) => Math.min(count - 1, s + 1))} disabled={step >= count - 1}>
        Next ▶
      </button>
      <span className="muted small">
        Step {Math.min(step + 1, count)} of {count}
      </span>
    </div>
  )
  return { step, controls }
}
