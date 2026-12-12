import { useState, type ReactNode } from 'react'
import type { Viz } from '../../../types'
import { useStepper } from '../../../components/Stepper'
import { addressSplit, amat, simulate, validate } from './cache'

const PRESETS = [
  { name: 'Slide trace (2 lines, LRU)', lines: 2, ways: 2, block: 1, trace: '1 5 1 7 7' },
  { name: 'Direct-mapped conflict', lines: 4, ways: 1, block: 1, trace: '0 4 0 4 0 4' },
  { name: 'Same trace, 2-way', lines: 4, ways: 2, block: 1, trace: '0 4 0 4 0 4' },
  { name: 'Spatial locality (4-word blocks)', lines: 4, ways: 1, block: 4, trace: '0 1 2 3 4 5 6 7 0 1' },
]

function CacheSim() {
  const [lines, setLines] = useState(2)
  const [ways, setWays] = useState(2)
  const [block, setBlock] = useState(1)
  const [trace, setTrace] = useState('1 5 1 7 7')
  const addrs = trace.split(/[\s,]+/).filter(Boolean).map((t) => (t.startsWith('0x') ? parseInt(t, 16) : parseInt(t, 10))).filter((n) => Number.isFinite(n) && n >= 0)
  const cfg = { lines, ways: Math.min(ways, lines), blockSize: block }
  const err = validate(cfg)
  const res = err ? [] : simulate(cfg, addrs)
  const { step, controls } = useStepper(Math.max(1, res.length), `${lines}/${ways}/${block}/${trace}`)
  const sets = cfg.lines / cfg.ways
  const cur = res[step]
  const hits = res.slice(0, step + 1).filter((a) => a.hit).length
  const mapping = cfg.ways === 1 ? 'direct mapped' : cfg.ways === cfg.lines ? 'fully associative' : `${cfg.ways}-way set associative`
  let body: ReactNode
  if (err) body = <span className="err">{err}</span>
  else if (!cur) body = <span className="muted">Enter some addresses.</span>
  else
    body = (
      <>
        <p className="small">
          <strong>{mapping}</strong>, {sets} set{sets > 1 ? 's' : ''} × {cfg.ways} way{cfg.ways > 1 ? 's' : ''}. Access {step + 1}: address {cur.address} → block{' '}
          {cur.block} = set {cur.set}, tag {cur.tag}, offset {cur.offset} →{' '}
          <span className={cur.hit ? 'hit' : 'miss'}>{cur.hit ? 'HIT' : `MISS (${cur.missKind})`}</span>
          {cur.evicted !== null && <> , evicts block {cur.evicted} (least recently used)</>}
        </p>
        <div className="table-wrap">
          <table className="grid-table">
            <thead>
              <tr><th>Set</th>{Array.from({ length: cfg.ways }, (_, w) => <th key={w}>Way {w}: V | tag | block</th>)}</tr>
            </thead>
            <tbody>
              {cur.state.map((set, si) => (
                <tr key={si}>
                  <td>{si}</td>
                  {set.map((l, w) => (
                    <td key={w} className={si === cur.set && w === cur.way ? (cur.hit ? 'st-ID' : 'st-stall') : ''}>
                      {l.valid ? `1 | ${l.tag} | M[${l.block * cfg.blockSize}${cfg.blockSize > 1 ? `..${l.block * cfg.blockSize + cfg.blockSize - 1}` : ''}]` : '0 | – | –'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="table-wrap">
          <table className="grid-table">
            <tbody>
              <tr><td className="instr">Address</td>{res.map((a, i) => <td key={i} style={{ fontWeight: i === step ? 700 : 400 }}>{a.address}</td>)}</tr>
              <tr><td className="instr">Result</td>{res.map((a, i) => <td key={i} className={i > step ? 'muted' : a.hit ? 'hit' : 'miss'}>{i > step ? '·' : a.hit ? 'H' : 'M'}</td>)}</tr>
            </tbody>
          </table>
        </div>
        {controls}
        <p>
          So far: {hits} hit{hits === 1 ? '' : 's'}, {step + 1 - hits} miss{step + 1 - hits === 1 ? '' : 'es'}, hit rate {((hits / (step + 1)) * 100).toFixed(0)}%.
        </p>
      </>
    )
  return (
    <div>
      <div className="stepper">
        {PRESETS.map((p) => (
          <button key={p.name} type="button" className="btn small" onClick={() => { setLines(p.lines); setWays(p.ways); setBlock(p.block); setTrace(p.trace) }}>
            {p.name}
          </button>
        ))}
      </div>
      <div className="controls">
        <label>Lines<select value={lines} onChange={(e) => setLines(+e.target.value)}>{[1, 2, 4, 8, 16].map((n) => <option key={n}>{n}</option>)}</select></label>
        <label>Ways (1 = direct)<select value={ways} onChange={(e) => setWays(+e.target.value)}>{[1, 2, 4, 8, 16].filter((n) => n <= lines).map((n) => <option key={n}>{n}</option>)}</select></label>
        <label>Block size<select value={block} onChange={(e) => setBlock(+e.target.value)}>{[1, 2, 4, 8].map((n) => <option key={n}>{n}</option>)}</select></label>
        <label style={{ flex: 1 }}>Address trace<input className="mono" value={trace} onChange={(e) => setTrace(e.target.value)} /></label>
      </div>
      <div className="out">{body}</div>
    </div>
  )
}

function Split() {
  const [addrBits, setAddrBits] = useState(16)
  const [cacheKB, setCacheKB] = useState(2)
  const [blockB, setBlockB] = useState(64)
  const [ways, setWays] = useState(1)
  const bytes = cacheKB * 1024
  const ok = bytes / blockB >= ways && Number.isInteger(Math.log2(bytes / blockB / ways))
  const s = ok ? addressSplit(addrBits, bytes, blockB, ways) : null
  const [hit, setHit] = useState(4)
  const [rate, setRate] = useState(5)
  const [pen, setPen] = useState(100)
  return (
    <div>
      <div className="controls">
        <label>Address bits<input type="number" value={addrBits} onChange={(e) => setAddrBits(+e.target.value)} style={{ width: '5rem' }} /></label>
        <label>Cache size (KB)<select value={cacheKB} onChange={(e) => setCacheKB(+e.target.value)}>{[0.25, 0.5, 1, 2, 4, 8, 16, 32, 64].map((n) => <option key={n}>{n}</option>)}</select></label>
        <label>Block (bytes)<select value={blockB} onChange={(e) => setBlockB(+e.target.value)}>{[4, 8, 16, 32, 64, 128].map((n) => <option key={n}>{n}</option>)}</select></label>
        <label>Ways<select value={ways} onChange={(e) => setWays(+e.target.value)}>{[1, 2, 4, 8, 16].map((n) => <option key={n}>{n}</option>)}</select></label>
      </div>
      {s ? (
        <div className="out">
          <div className="bits">
            <div className="field f0"><span className="lbl">tag</span><span className="val">{s.tag} bits</span></div>
            <div className="field f1"><span className="lbl">{ways === 1 ? 'line' : 'set'}</span><span className="val">{s.index} bits</span></div>
            <div className="field f2"><span className="lbl">offset (word/byte)</span><span className="val">{s.offset} bits</span></div>
          </div>
          <p className="small mono">
            lines = {bytes} / {blockB} = {s.lines}; sets = {s.lines} / {ways} = {s.sets}; offset = log₂{blockB} = {s.offset}; index = log₂{s.sets} = {s.index}; tag = {addrBits} − {s.index} − {s.offset} = {s.tag}
          </p>
        </div>
      ) : (
        <div className="out err">That geometry doesn’t divide evenly.</div>
      )}
      <h4>AMAT</h4>
      <div className="controls">
        <label>Hit time (ns)<input type="number" value={hit} onChange={(e) => setHit(+e.target.value)} style={{ width: '5rem' }} /></label>
        <label>Miss rate (%)<input type="number" value={rate} onChange={(e) => setRate(+e.target.value)} style={{ width: '5rem' }} /></label>
        <label>Miss penalty (ns)<input type="number" value={pen} onChange={(e) => setPen(+e.target.value)} style={{ width: '6rem' }} /></label>
      </div>
      <div className="out mono small">
        AMAT = {hit} + {rate / 100} × {pen} = <strong>{+amat(hit, rate / 100, pen).toFixed(3)} ns</strong>
      </div>
    </div>
  )
}

export const viz: Viz[] = [
  { id: 'cache', title: 'Cache simulator', blurb: 'Step through an address trace in a direct-mapped, set-associative or fully associative cache with LRU replacement.', Component: CacheSim },
  { id: 'split', title: 'Address breakdown and AMAT', blurb: 'Work out tag, index and offset widths for any cache, then its average memory access time.', Component: Split },
]
