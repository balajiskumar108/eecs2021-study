import { useState, type ReactNode } from 'react'
import type { Viz } from '../../../types'
import { useStepper } from '../../../components/Stepper'
import { groupBinary, invert, positionalValue, repeatedDivision, signedForms, toBits } from './convert'

function Converter() {
  const [n, setN] = useState('45')
  const [base, setBase] = useState(2)
  let res: ReturnType<typeof repeatedDivision> | null = null
  let err = ''
  try {
    res = repeatedDivision(Number(n), base)
  } catch (e) {
    err = (e as Error).message
  }
  const { step, controls } = useStepper(res?.steps.length ?? 1, `${n}/${base}`)
  return (
    <div>
      <div className="controls">
        <label>
          Decimal number
          <input className="mono" value={n} onChange={(e) => setN(e.target.value.replace(/[^0-9]/g, ''))} size={12} />
        </label>
        <label>
          Target base
          <select value={base} onChange={(e) => setBase(+e.target.value)}>
            <option value={2}>2 (binary)</option>
            <option value={8}>8 (octal)</option>
            <option value={16}>16 (hex)</option>
          </select>
        </label>
      </div>
      {err || !res ? (
        <div className="out err">{err}</div>
      ) : (
        <div className="out">
          <ol className="steps">
            {res.steps.slice(0, step + 1).map((s, i) => (
              <li key={i} className={i === step ? 'current' : ''}>
                {s.n} ÷ {base} = {s.q} remainder {s.r}
                {base === 16 && s.r > 9 ? ` (${s.digit})` : ''}
              </li>
            ))}
          </ol>
          <p>
            Read remainders bottom to top:{' '}
            <strong className="mono">
              ({res.steps.slice(0, step + 1).map((s) => s.digit).reverse().join('')}){base === 2 ? '₂' : base === 8 ? '₈' : '₁₆'}
            </strong>
            {step === res.steps.length - 1 && ' ✓'}
          </p>
          {base === 2 && step === res.steps.length - 1 && (
            <p className="muted small">
              Shortcut check: group by 4 → {groupBinary(res.result, 4).groups.join(' ')} = {groupBinary(res.result, 4).digits}₁₆; group by 3 →{' '}
              {groupBinary(res.result, 3).groups.join(' ')} = {groupBinary(res.result, 3).digits}₈
            </p>
          )}
          {controls}
        </div>
      )}
    </div>
  )
}

function ToDecimal() {
  const [text, setText] = useState('1327')
  const [base, setBase] = useState(8)
  let out: ReactNode
  try {
    const r = positionalValue(text, base)
    out = (
      <div className="table-wrap">
        <table className="grid-table">
          <thead>
            <tr><th>Position</th><th>Digit</th><th>Weight</th><th>Contribution</th></tr>
          </thead>
          <tbody>
            {r.terms.map((t) => (
              <tr key={t.position}>
                <td>{t.position}</td>
                <td>{t.digit}{t.value > 9 ? ` (${t.value})` : ''}</td>
                <td>{base}^{t.position} = {t.weight}</td>
                <td>{t.value} × {t.weight} = {t.contribution}</td>
              </tr>
            ))}
            <tr><td colSpan={3}><strong>Sum</strong></td><td><strong>{r.total}</strong></td></tr>
          </tbody>
        </table>
      </div>
    )
  } catch (e) {
    out = <div className="out err">{(e as Error).message}</div>
  }
  return (
    <div>
      <div className="controls">
        <label>
          Number
          <input className="mono" value={text} onChange={(e) => setText(e.target.value)} size={12} />
        </label>
        <label>
          Its base
          <select value={base} onChange={(e) => setBase(+e.target.value)}>
            <option value={2}>2</option>
            <option value={8}>8</option>
            <option value={10}>10</option>
            <option value={16}>16</option>
          </select>
        </label>
      </div>
      {out}
    </div>
  )
}

function Signed() {
  const [v, setV] = useState(-3)
  const [bits, setBits] = useState(4)
  const f = signedForms(v, bits)
  const mag = toBits(Math.abs(v), bits)
  return (
    <div>
      <div className="controls">
        <label>
          Value
          <input type="number" value={v} onChange={(e) => setV(Math.trunc(+e.target.value))} style={{ width: '6rem' }} />
        </label>
        <label>
          Bits
          <select value={bits} onChange={(e) => setBits(+e.target.value)}>
            {[4, 8, 12, 16].map((b) => <option key={b}>{b}</option>)}
          </select>
        </label>
      </div>
      <div className="out">
        <dl className="kv">
          <dt>Sign and magnitude</dt><dd>{f.signMag ?? 'out of range'}</dd>
          <dt>1’s complement</dt><dd>{f.ones ?? 'out of range'}</dd>
          <dt>2’s complement</dt><dd>{f.twos ?? 'out of range'}</dd>
          <dt>2’s comp. range</dt><dd>{-(2 ** (bits - 1))} to {2 ** (bits - 1) - 1}</dd>
        </dl>
        {v < 0 && f.twos && (
          <p className="small">
            How: write |{v}| = <span className="mono">{mag}</span>, invert every bit → <span className="mono">{invert(mag)}</span>, add 1 →{' '}
            <span className="mono">{f.twos}</span>.
          </p>
        )}
      </div>
    </div>
  )
}

export const viz: Viz[] = [
  { id: 'convert', title: 'Repeated division', blurb: 'Convert a decimal number to binary, octal or hex one division at a time.', Component: Converter },
  { id: 'to-decimal', title: 'Positional value', blurb: 'Expand any base-b number into digit × weight terms and add them up.', Component: ToDecimal },
  { id: 'signed', title: 'Negative numbers', blurb: 'Compare sign-and-magnitude, 1’s complement and 2’s complement for the same value.', Component: Signed },
]
