import { useState } from 'react'
import type { Viz } from '../../../types'
import { addressSplit } from '../../cache/viz/cache'
import { fmtTime, period } from '../../intro/viz/clock'

function Cache() {
  const s = addressSplit(32, 16 * 1024, 32, 8)
  const [addr, setAddr] = useState('0x42001234')
  const a = parseInt(addr.replace(/^0x/i, ''), 16) >>> 0
  const valid = /^(0x)?[0-9a-f]{1,8}$/i.test(addr.trim())
  const offset = a & 31
  const set = (a >>> 5) & 63
  const tag = a >>> 11
  return (
    <div>
      <p className="small">From the datasheet: 16 KB of the 400 KB SRAM is used as an eight-way set-associative, read-only cache with 32-byte blocks.</p>
      <div className="out mono small">
        lines = 16384 / 32 = {s.lines}; sets = {s.lines} / 8 = {s.sets}; offset = {s.offset} bits; set index = {s.index} bits; tag = 32 − 6 − 5 = {s.tag} bits
      </div>
      <div className="controls">
        <label>Address (hex)<input className="mono" value={addr} onChange={(e) => setAddr(e.target.value.trim())} size={14} /></label>
      </div>
      {valid ? (
        <div className="bits">
          <div className="field f0"><span className="lbl">tag (21)</span><span className="val">{tag.toString(2).padStart(21, '0')}</span><span className="dec">0x{tag.toString(16)}</span></div>
          <div className="field f1"><span className="lbl">set (6)</span><span className="val">{set.toString(2).padStart(6, '0')}</span><span className="dec">{set}</span></div>
          <div className="field f2"><span className="lbl">offset (5)</span><span className="val">{offset.toString(2).padStart(5, '0')}</span><span className="dec">{offset}</span></div>
        </div>
      ) : (
        <div className="out err">Enter a hex address.</div>
      )}
      <p className="muted small">The set count and field widths are calculated from the datasheet’s numbers; the datasheet itself doesn’t list them.</p>
    </div>
  )
}

function Speed() {
  const [mhz, setMhz] = useState(160)
  const [cycles, setCycles] = useState(1000000)
  return (
    <div>
      <div className="controls">
        <label>CPU clock (MHz)<select value={mhz} onChange={(e) => setMhz(+e.target.value)}>{[20, 40, 80, 160].map((n) => <option key={n}>{n}</option>)}</select></label>
        <label>Cycles your code needs<input className="mono" type="number" value={cycles} onChange={(e) => setCycles(+e.target.value)} style={{ width: '9rem' }} /></label>
      </div>
      <div className="out mono small">
        period = 1 / {mhz} MHz = {fmtTime(period(mhz * 1e6))}
        <br />
        CPU time = {cycles.toLocaleString()} × {fmtTime(period(mhz * 1e6))} = <strong>{fmtTime(cycles * period(mhz * 1e6))}</strong>
        <br />
        CoreMark at this clock ≈ 3.02 × {mhz} = {(3.02 * mhz).toFixed(1)} (datasheet: 483.27 at 160 MHz)
      </div>
    </div>
  )
}

export const viz: Viz[] = [
  { id: 'cache', title: 'ESP32-C3 cache address breakdown', blurb: 'Apply Unit 8 to a real chip: split an address into tag, set and offset for its 16 KB 8-way cache.', Component: Cache },
  { id: 'speed', title: 'Clock and CPU time on the board', blurb: 'Apply Unit 4: clock period and CPU time at the chip’s clock settings.', Component: Speed },
]
