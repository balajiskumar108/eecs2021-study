import { useState } from 'react'
import type { Viz } from '../../../types'
import { fmtHz, fmtTime, period } from './clock'
import { encode } from '../../assembly/viz/riscv'

function Clock() {
  const [ghz, setGhz] = useState(3)
  const hz = ghz * 1e9
  return (
    <div>
      <div className="controls">
        <label>
          Clock frequency: {fmtHz(hz)}
          <input type="range" min={0.01} max={5} step={0.01} value={ghz} onChange={(e) => setGhz(+e.target.value)} />
        </label>
        <div className="stepper">
          {[[0.00225, '1951 (2.25 MHz)'], [0.16, 'ESP32-C3 (160 MHz)'], [2, '2 GHz'], [3, '3 GHz']].map(([v, l]) => (
            <button key={l} type="button" className="btn small" onClick={() => setGhz(v as number)}>{l}</button>
          ))}
        </div>
      </div>
      <div className="out mono">
        clock period = 1 / {fmtHz(hz)} = <strong>{fmtTime(period(hz))}</strong>
        <br />
        cycles in 1 ms = {(hz / 1000).toLocaleString()}
      </div>
    </div>
  )
}

const LADDER = [
  { c: 'A[i] = A[i] + 1;', asm: ['slli x5, x6, 2', 'add x5, x10, x5', 'lw x7, 0(x5)', 'addi x7, x7, 1', 'sw x7, 0(x5)'] },
  { c: 'f = (g + h) - (i + j);', asm: ['add x5, x20, x21', 'add x6, x22, x23', 'sub x19, x5, x6'] },
]

function Ladder() {
  const [k, setK] = useState(0)
  const ex = LADDER[k]
  return (
    <div>
      <div className="stepper">
        {LADDER.map((l, i) => <button key={i} type="button" className="btn small" onClick={() => setK(i)}><code>{l.c}</code></button>)}
      </div>
      <div className="out">
        <p className="small muted">High-level language</p>
        <pre><code>{ex.c}</code></pre>
        <p className="small muted">Assembly (compiler output; i in x6, base of A in x10 / f..j in x19..x23)</p>
        <pre><code>{ex.asm.join('\n')}</code></pre>
        <p className="small muted">Machine code (assembler output)</p>
        <pre><code>{ex.asm.map((a) => `${encode(a).hex}   ${encode(a).binary.match(/.{8}/g)!.join(' ')}`).join('\n')}</code></pre>
      </div>
    </div>
  )
}

export const viz: Viz[] = [
  { id: 'ladder', title: 'Levels of program code', blurb: 'One statement at three levels of abstraction: high-level language, assembly, binary.', Component: Ladder },
  { id: 'clock', title: 'Clock rate and clock period', blurb: 'Clock period = 1 / clock frequency. (The slide’s “1/(clock cycle)” is a typo.)', Component: Clock },
]
