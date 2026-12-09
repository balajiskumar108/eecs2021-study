import { useState } from 'react'
import type { Viz } from '../../../types'
import { decodeBits, encodeSteps, LAYOUT, toBits, type Precision } from './ieee'

function Explorer() {
  const [p, setP] = useState<Precision>('single')
  const [bits, setBits] = useState(() => toBits(-0.75, 'single'))
  const [text, setText] = useState('-0.75')
  const L = LAYOUT[p]
  const d = decodeBits(bits, p)

  function fromText(t: string) {
    setText(t)
    const x = t.trim().toLowerCase() === 'nan' ? NaN : t.trim().toLowerCase().replace('inf', 'Infinity') === '-Infinity' ? -Infinity : Number(t)
    if (t.trim() !== '' && (!Number.isNaN(x) || t.trim().toLowerCase() === 'nan')) setBits(toBits(x, p))
  }
  function flip(i: number) {
    const nb = bits.slice(0, i) + (bits[i] === '1' ? '0' : '1') + bits.slice(i + 1)
    setBits(nb)
    setText(String(decodeBits(nb, p).value))
  }
  const seg = (from: number, to: number, cls: string) =>
    [...bits.slice(from, to)].map((b, k) => (
      <button key={from + k} type="button" className={`bitbtn ${cls}`} onClick={() => flip(from + k)} title={`bit ${bits.length - 1 - (from + k)}`}>
        {b}
      </button>
    ))
  const stored = p === 'single' ? Math.fround(Number(text)) : Number(text)

  return (
    <div>
      <div className="controls">
        <label>
          Decimal value
          <input className="mono" value={text} onChange={(e) => fromText(e.target.value)} size={16} />
        </label>
        <label>
          Precision
          <select value={p} onChange={(e) => { const np = e.target.value as Precision; setP(np); setBits(toBits(d.value, np)) }}>
            <option value="single">Single (32-bit)</option>
            <option value="double">Double (64-bit)</option>
          </select>
        </label>
        <div className="stepper">
          {['0.1', '1', '-0.75', '0.15625', '-118.625', 'Infinity', 'NaN', '1e-45'].map((x) => (
            <button key={x} type="button" className="btn small" onClick={() => fromText(x)}>{x}</button>
          ))}
        </div>
      </div>
      <div className="out">
        <div className={`ieee-bits ${p}`}>
          <div className="grp"><span className="lbl">S</span><div>{seg(0, 1, 'f3')}</div></div>
          <div className="grp"><span className="lbl">Exponent ({L.exp} bits, bias {L.bias})</span><div>{seg(1, 1 + L.exp, 'f0')}</div></div>
          <div className="grp"><span className="lbl">Fraction ({L.frac} bits)</span><div>{seg(1 + L.exp, bits.length, 'f1')}</div></div>
        </div>
        <p className="muted small">Click any bit to flip it.</p>
        <dl className="kv">
          <dt>Class</dt><dd>{d.kind}</dd>
          <dt>Exponent field</dt><dd>{d.exponent} = {d.expValue}</dd>
          <dt>Value</dt><dd>{d.formula}</dd>
          <dt>Exactly</dt><dd>{String(d.value)}</dd>
          <dt>Hex</dt><dd>{d.hex}</dd>
          {Number.isFinite(Number(text)) && text.trim() !== '' && stored !== Number(text) && (
            <>
              <dt>Rounding</dt>
              <dd>{text} is not exactly representable; error {(stored - Number(text)).toExponential(3)}</dd>
            </>
          )}
        </dl>
        <h4>By hand</h4>
        <ol className="steps">
          {encodeSteps(Number(text), p).map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      </div>
    </div>
  )
}

export const viz: Viz[] = [
  { id: 'ieee', title: 'IEEE-754 explorer', blurb: 'Type a number to see its sign, exponent and fraction bits, or flip bits to see what number they make.', Component: Explorer },
]
