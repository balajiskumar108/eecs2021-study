import { useState, type ReactNode } from 'react'
import type { Viz } from '../../../types'
import { loopPattern, parseProgram, predict, schedule, type Predictor } from './pipeline'

const PROGRAMS: Record<string, string> = {
  'Slide 34 exercise': 'lw x8, 4(x4)\nsw x5, 0(x8)\nlw x6, 4(x2)\nsub x7, x6, x4\nsw x6, 0(x7)',
  'Code scheduling, before': 'ld x1, 0(x31)\nld x2, 8(x31)\nadd x3, x1, x2\nsd x3, 24(x31)\nld x4, 16(x31)\nadd x5, x1, x4\nsd x5, 32(x31)',
  'Code scheduling, after': 'ld x1, 0(x31)\nld x2, 8(x31)\nld x4, 16(x31)\nadd x3, x1, x2\nsd x3, 24(x31)\nadd x5, x1, x4\nsd x5, 32(x31)',
  'ALU chain': 'lw x5, 0(x10)\nadd x6, x5, x7\nsub x8, x6, x9\nsw x8, 0(x11)',
}

function Pipeline() {
  const [src, setSrc] = useState(PROGRAMS['Slide 34 exercise'])
  const [fwd, setFwd] = useState(true)
  let body: ReactNode
  try {
    const s = schedule(parseProgram(src), fwd)
    body = (
      <>
        <div className="table-wrap">
          <table className="grid-table">
            <thead>
              <tr><th>Instruction</th>{Array.from({ length: s.totalCycles }, (_, i) => <th key={i}>{i + 1}</th>)}</tr>
            </thead>
            <tbody>
              {s.rows.map((r, i) => (
                <tr key={i}>
                  <td className="instr">{r.instr.text}</td>
                  {r.cells.map((c, j) => <td key={j} className={c ? `st-${c}` : ''}>{c === 'stall' ? '–' : c ?? ''}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="small">
          {s.rows.filter((r) => r.stalls).map((r, i) => (
            <li key={i}><code>{r.instr.text}</code>: {r.stalls} stall{r.stalls > 1 ? 's' : ''} waiting for {r.reason}</li>
          ))}
        </ul>
        <dl className="kv">
          <dt>Sequential (5 cycles each)</dt><dd>{s.sequentialCycles} cycles</dd>
          <dt>Ideal pipeline (n + 4)</dt><dd>{s.idealCycles} cycles</dd>
          <dt>This pipeline</dt><dd><strong>{s.totalCycles} cycles</strong> ({s.stalls} stall{s.stalls === 1 ? '' : 's'})</dd>
        </dl>
      </>
    )
  } catch (e) {
    body = <span className="err">{(e as Error).message}</span>
  }
  return (
    <div>
      <div className="stepper">
        {Object.keys(PROGRAMS).map((k) => <button key={k} type="button" className="btn small" onClick={() => setSrc(PROGRAMS[k])}>{k}</button>)}
      </div>
      <div className="controls" style={{ alignItems: 'stretch' }}>
        <label style={{ flex: 1, minWidth: '240px' }}>
          Program (x0–x31 registers)
          <textarea value={src} onChange={(e) => setSrc(e.target.value)} spellCheck={false} />
        </label>
        <label style={{ flexDirection: 'row', alignItems: 'center', gap: '0.4rem' }}>
          <input type="checkbox" checked={fwd} onChange={(e) => setFwd(e.target.checked)} /> Forwarding
        </label>
      </div>
      <div className="out">{body}</div>
      <p className="muted small">
        Model: register file writes in the first half of a cycle and reads in the second. Without forwarding a dependent instruction waits until the
        producer’s WB. With forwarding only a load followed directly by a user of its result stalls (1 cycle). Branches are not modelled.
      </p>
    </div>
  )
}

function Predictors() {
  const [iters, setIters] = useState(4)
  const [reps, setReps] = useState(3)
  const [kind, setKind] = useState<Predictor>('2-bit')
  const pat = loopPattern(iters, reps)
  const res = predict(kind, pat)
  const misses = res.filter((r) => !r.correct).length
  const stateName = (s: number) => (kind === '1-bit' ? (s ? 'T' : 'N') : ['strong N', 'weak N', 'weak T', 'strong T'][s])
  return (
    <div>
      <div className="controls">
        <label>Loop iterations<input type="number" min={2} max={12} value={iters} onChange={(e) => setIters(Math.max(2, Math.min(12, +e.target.value)))} style={{ width: '5rem' }} /></label>
        <label>Times the loop runs<input type="number" min={1} max={6} value={reps} onChange={(e) => setReps(Math.max(1, Math.min(6, +e.target.value)))} style={{ width: '5rem' }} /></label>
        <label>
          Predictor
          <select value={kind} onChange={(e) => setKind(e.target.value as Predictor)}>
            <option>1-bit</option>
            <option>2-bit</option>
          </select>
        </label>
      </div>
      <div className="out table-wrap">
        <table className="grid-table">
          <tbody>
            <tr><td className="instr">State before</td>{res.map((r, i) => <td key={i}>{stateName(r.before)}</td>)}</tr>
            <tr><td className="instr">Prediction</td>{res.map((r, i) => <td key={i}>{r.prediction ? 'T' : 'N'}</td>)}</tr>
            <tr><td className="instr">Actual</td>{res.map((r, i) => <td key={i}>{r.taken ? 'T' : 'N'}</td>)}</tr>
            <tr><td className="instr">Result</td>{res.map((r, i) => <td key={i} className={r.correct ? 'hit' : 'miss'}>{r.correct ? '✓' : '✗'}</td>)}</tr>
          </tbody>
        </table>
        <p>
          {misses} mispredictions out of {res.length} ({((1 - misses / res.length) * 100).toFixed(0)}% accuracy). Starting state: predict taken.
        </p>
      </div>
      <p className="muted small">The 1-bit predictor misses at the loop exit and again on re-entry; the 2-bit predictor needs two misses in a row to change its mind, so it misses only at the exit.</p>
    </div>
  )
}

export const viz: Viz[] = [
  { id: 'pipeline', title: 'Pipeline diagram with hazards', blurb: 'Type a program and see the cycle-by-cycle diagram, stalls and total cycles, with or without forwarding.', Component: Pipeline },
  { id: 'predictor', title: '1-bit vs 2-bit branch predictor', blurb: 'Run a loop’s back-branch through a predictor and count the misses.', Component: Predictors },
]
