import { useState } from 'react'
import type { Viz } from '../../../types'
import { useStepper } from '../../../components/Stepper'
import { rippleAdd, runFlipFlop, type FF } from './logic'

function Adder() {
  const [bits, setBits] = useState(4)
  const [a, setA] = useState(3)
  const [b, setB] = useState(5)
  const [sub, setSub] = useState(true)
  const r = rippleAdd(a, b, bits, sub)
  const { step, controls } = useStepper(bits, `${a}/${b}/${bits}/${sub}`)
  const bin = (v: number) => (v & (2 ** bits - 1)).toString(2).padStart(bits, '0')
  return (
    <div>
      <div className="controls">
        <label>A<input type="number" value={a} onChange={(e) => setA(Math.trunc(+e.target.value))} style={{ width: '5rem' }} /></label>
        <label>
          Operation
          <select value={sub ? 'sub' : 'add'} onChange={(e) => setSub(e.target.value === 'sub')}>
            <option value="add">A + B</option>
            <option value="sub">A − B</option>
          </select>
        </label>
        <label>B<input type="number" value={b} onChange={(e) => setB(Math.trunc(+e.target.value))} style={{ width: '5rem' }} /></label>
        <label>
          Width
          <select value={bits} onChange={(e) => setBits(+e.target.value)}>
            {[4, 8].map((n) => <option key={n} value={n}>{n} bits</option>)}
          </select>
        </label>
      </div>
      <div className="out">
        <p className="small mono">
          A = {bin(a)}, B = {bin(b)}
          {sub && <> → B is XORed with SUB = 1 to give {bin(~b)}, and carry-in c₀ = 1 adds the final 1 of the 2’s complement.</>}
        </p>
        <table className="grid-table">
          <thead>
            <tr><th>Full adder</th>{[...r.steps].reverse().map((s) => <th key={s.i}>bit {s.i}</th>)}</tr>
          </thead>
          <tbody>
            {(['a', 'bIn', 'cin', 'sum', 'cout'] as const).map((k) => (
              <tr key={k}>
                <td className="instr">{{ a: 'A', bIn: sub ? 'B ⊕ 1' : 'B', cin: 'carry in', sum: 'sum = A⊕B⊕c', cout: 'carry out' }[k]}</td>
                {[...r.steps].reverse().map((s) => (
                  <td key={s.i} className={s.i === step ? 'st-EX' : ''}>
                    {s.i > step && (k === 'sum' || k === 'cout' || (k === 'cin' && s.i !== 0)) ? '·' : s[k]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {controls}
        {step === bits - 1 && (
          <p>
            Result <strong className="mono">{bin(r.sum)}</strong> = {r.sum} unsigned, {r.signed} signed. Carry out = {r.carryOut}.{' '}
            {r.overflow ? <span className="err">Signed overflow: the carry into the sign bit differs from the carry out.</span> : 'No signed overflow.'}
          </p>
        )}
      </div>
    </div>
  )
}

function FlipFlop() {
  const [kind, setKind] = useState<FF>('JK')
  const [a, setA] = useState('1 1 0 1 1 0 0 1')
  const [b, setB] = useState('0 1 0 1 1 1 0 0')
  const parse = (s: string) => s.split(/[\s,]+/).filter(Boolean).map((x) => (x === '1' ? 1 : 0))
  const A = parse(a)
  const B = parse(b)
  const n = A.length
  const two = kind === 'JK' || kind === 'SR'
  const q = runFlipFlop(kind, A.map((v, i) => [v, B[i] ?? 0]))
  const names: Record<FF, [string, string]> = { D: ['D', ''], T: ['T', ''], JK: ['J', 'K'], SR: ['S', 'R'] }
  return (
    <div>
      <div className="controls">
        <label>
          Flip-flop
          <select value={kind} onChange={(e) => setKind(e.target.value as FF)}>
            <option value="D">D</option>
            <option value="T">T</option>
            <option value="JK">JK</option>
            <option value="SR">SR</option>
          </select>
        </label>
        <label>{names[kind][0]} at each rising edge<input className="mono" value={a} onChange={(e) => setA(e.target.value)} size={22} /></label>
        {two && <label>{names[kind][1]} at each rising edge<input className="mono" value={b} onChange={(e) => setB(e.target.value)} size={22} /></label>}
      </div>
      <div className="out">
        <table className="grid-table">
          <tbody>
            <tr><td className="instr">Clock edge</td>{A.map((_, i) => <td key={i}>↑{i + 1}</td>)}</tr>
            <tr><td className="instr">{names[kind][0]}</td>{A.map((v, i) => <td key={i}>{v}</td>)}</tr>
            {two && <tr><td className="instr">{names[kind][1]}</td>{A.map((_, i) => <td key={i}>{B[i] ?? 0}</td>)}</tr>}
            <tr><td className="instr">Q after edge (Q₀ = 0)</td>{q.map((v, i) => <td key={i} className={v === null ? 'st-stall' : v ? 'st-ID' : ''}>{v === null ? '?' : v}</td>)}</tr>
          </tbody>
        </table>
        <p className="small muted">
          {kind === 'D' && 'D: Q takes the value of D at each edge.'}
          {kind === 'T' && 'T: Q toggles when T = 1 and holds when T = 0.'}
          {kind === 'JK' && 'JK: 00 hold, 10 set, 01 reset, 11 toggle.'}
          {kind === 'SR' && 'SR: 00 hold, 10 set, 01 reset, 11 forbidden (shown as ?).'} {n} edges.
        </p>
      </div>
    </div>
  )
}

export const viz: Viz[] = [
  { id: 'adder', title: 'Ripple-carry adder / subtractor', blurb: 'Step through the full adders one bit at a time. Subtraction is addition of the 2’s complement.', Component: Adder },
  { id: 'flipflop', title: 'Flip-flop timing', blurb: 'Feed inputs to an edge-triggered D, T, JK or SR flip-flop and read Q after each rising edge.', Component: FlipFlop },
]
