import { useState } from 'react'
import type { Viz } from '../../../types'
import { amdahl, averageCPI, cpiWithBranches, cpuTime } from './perf'
import { fmtTime } from '../../intro/viz/clock'

function num(v: string) {
  const n = Number(v)
  return Number.isFinite(n) ? n : 0
}

function Machine({ label, s, set }: { label: string; s: { ic: string; cpi: string; ghz: string }; set: (k: 'ic' | 'cpi' | 'ghz', v: string) => void }) {
  const t = cpuTime(num(s.ic), num(s.cpi), 1 / (num(s.ghz) * 1e9))
  return (
    <div className="out">
      <strong>{label}</strong>
      <div className="controls">
        <label>Instruction count<input className="mono" value={s.ic} onChange={(e) => set('ic', e.target.value)} size={12} /></label>
        <label>CPI<input className="mono" value={s.cpi} onChange={(e) => set('cpi', e.target.value)} size={5} /></label>
        <label>Clock (GHz)<input className="mono" value={s.ghz} onChange={(e) => set('ghz', e.target.value)} size={5} /></label>
      </div>
      <div className="small mono">
        {s.ic} × {s.cpi} × {fmtTime(1 / (num(s.ghz) * 1e9))} = <strong>{fmtTime(t)}</strong>
      </div>
    </div>
  )
}

function Compare() {
  const [a, setA] = useState({ ic: '1000000', cpi: '2.0', ghz: '4' })
  const [b, setB] = useState({ ic: '1000000', cpi: '1.2', ghz: '2' })
  const ta = cpuTime(num(a.ic), num(a.cpi), 1 / (num(a.ghz) * 1e9))
  const tb = cpuTime(num(b.ic), num(b.cpi), 1 / (num(b.ghz) * 1e9))
  const faster = ta <= tb ? 'A' : 'B'
  const ratio = ta <= tb ? tb / ta : ta / tb
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
        <Machine label="Computer A" s={a} set={(k, v) => setA({ ...a, [k]: v })} />
        <Machine label="Computer B" s={b} set={(k, v) => setB({ ...b, [k]: v })} />
      </div>
      <p>
        {Number.isFinite(ratio) && ta > 0 && tb > 0 ? (
          <>
            <strong>Computer {faster}</strong> is faster by {ratio.toFixed(3)}× (performance ratio = slower time ÷ faster time).
          </>
        ) : (
          'Fill in positive numbers.'
        )}
      </p>
      <p className="muted small">Defaults are the slide example: 250 ps with CPI 2.0 versus 500 ps with CPI 1.2, so A wins by 1.2×.</p>
    </div>
  )
}

function Mix() {
  const [rows, setRows] = useState([
    { name: 'A', cpi: '1', count: '2' },
    { name: 'B', cpi: '2', count: '1' },
    { name: 'C', cpi: '3', count: '2' },
  ])
  const r = averageCPI(rows.map((x) => ({ name: x.name, cpi: num(x.cpi), count: num(x.count) })))
  const upd = (i: number, k: 'cpi' | 'count', v: string) => setRows(rows.map((x, j) => (j === i ? { ...x, [k]: v } : x)))
  return (
    <div>
      <table className="grid-table">
        <thead><tr><th>Class</th><th>CPI</th><th>Count (or %)</th><th>Cycles</th></tr></thead>
        <tbody>
          {rows.map((x, i) => (
            <tr key={i}>
              <td>{x.name}</td>
              <td><input className="mono" value={x.cpi} onChange={(e) => upd(i, 'cpi', e.target.value)} size={4} /></td>
              <td><input className="mono" value={x.count} onChange={(e) => upd(i, 'count', e.target.value)} size={6} /></td>
              <td>{+(num(x.cpi) * num(x.count)).toFixed(4)}</td>
            </tr>
          ))}
          <tr><td>Total</td><td /><td>{+r.ic.toFixed(4)}</td><td>{+r.cycles.toFixed(4)}</td></tr>
        </tbody>
      </table>
      <div className="stepper">
        <button type="button" className="btn small" onClick={() => setRows([...rows, { name: String.fromCharCode(65 + rows.length), cpi: '1', count: '1' }])}>+ class</button>
        {rows.length > 1 && <button type="button" className="btn small" onClick={() => setRows(rows.slice(0, -1))}>− class</button>}
      </div>
      <p>
        Average CPI = {+r.cycles.toFixed(4)} / {+r.ic.toFixed(4)} = <strong>{r.cpi.toFixed(3)}</strong>
      </p>
    </div>
  )
}

function Amdahl() {
  const [p, setP] = useState(0.7)
  const ns = [1, 2, 4, 8, 16, 64, 1024]
  return (
    <div>
      <div className="controls">
        <label>
          Parallel fraction p = {p.toFixed(2)}
          <input type="range" min={0} max={1} step={0.01} value={p} onChange={(e) => setP(+e.target.value)} />
        </label>
      </div>
      <table className="grid-table">
        <thead><tr><th>Processors n</th>{ns.map((n) => <th key={n}>{n}</th>)}</tr></thead>
        <tbody><tr><td>Speedup</td>{ns.map((n) => <td key={n}>{amdahl(p, n).toFixed(2)}</td>)}</tr></tbody>
      </table>
      <p className="small">
        Speedup = 1 / ((1 − p) + p/n). No matter how many processors, it never exceeds 1/(1 − p) ={' '}
        <strong>{p >= 1 ? '∞' : (1 / (1 - p)).toFixed(2)}</strong>.
      </p>
    </div>
  )
}

function Branches() {
  const [s, set] = useState({ cpi: '1', frac: '0.2', pen: '3', acc: '0.9' })
  const noPred = cpiWithBranches(num(s.cpi), num(s.frac), num(s.pen), 0)
  const withPred = cpiWithBranches(num(s.cpi), num(s.frac), num(s.pen), num(s.acc))
  return (
    <div>
      <div className="controls">
        <label>Base CPI<input className="mono" value={s.cpi} onChange={(e) => set({ ...s, cpi: e.target.value })} size={4} /></label>
        <label>Branch fraction<input className="mono" value={s.frac} onChange={(e) => set({ ...s, frac: e.target.value })} size={4} /></label>
        <label>Penalty (cycles)<input className="mono" value={s.pen} onChange={(e) => set({ ...s, pen: e.target.value })} size={4} /></label>
        <label>Prediction accuracy<input className="mono" value={s.acc} onChange={(e) => set({ ...s, acc: e.target.value })} size={4} /></label>
      </div>
      <div className="out small mono">
        Always stall: CPI = {s.cpi} + {s.frac} × {s.pen} = {noPred.toFixed(3)}<br />
        With prediction: CPI = {s.cpi} + {s.frac} × (1 − {s.acc}) × {s.pen} = {withPred.toFixed(3)}<br />
        Speedup from prediction = {(noPred / withPred).toFixed(3)}×
      </div>
    </div>
  )
}

export const viz: Viz[] = [
  { id: 'compare', title: 'CPU time and comparing two machines', blurb: 'CPU time = IC × CPI × clock period. Change any factor and see who wins.', Component: Compare },
  { id: 'mix', title: 'Average CPI from an instruction mix', blurb: 'Weighted average of each class’s CPI. Defaults are the slide’s “sequence 1”.', Component: Mix },
  { id: 'branches', title: 'CPI with branch penalties', blurb: 'How much a branch predictor buys you (Module 7 exercise).', Component: Branches },
  { id: 'amdahl', title: 'Amdahl’s Law', blurb: 'The serial part of a program caps the speedup from more processors.', Component: Amdahl },
]
