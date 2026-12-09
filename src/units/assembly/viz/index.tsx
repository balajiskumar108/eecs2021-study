import { useState, type ReactNode } from 'react'
import type { Viz } from '../../../types'
import { decode, encode, type Encoded } from './riscv'

function Fields({ enc }: { enc: Encoded }) {
  return (
    <div>
      <div className="bits">
        {enc.fields.map((f, i) => (
          <div key={i} className={`field f${i % 6}`} title={f.name}>
            <span className="lbl">{f.name}</span>
            <span className="val">{f.bits}</span>
            {f.note && <span className="dec">{f.note}</span>}
          </div>
        ))}
      </div>
      <dl className="kv" style={{ marginTop: '0.75rem' }}>
        <dt>Format</dt><dd>{enc.format}-type</dd>
        <dt>Binary</dt><dd>{enc.binary.match(/.{4}/g)!.join(' ')}</dd>
        <dt>Hex</dt><dd>{enc.hex}</dd>
      </dl>
    </div>
  )
}

const EXAMPLES = ['add x9, x20, x21', 'sub x5, x6, x7', 'addi sp, sp, -16', 'lw x5, 8(x10)', 'sw x5, 8(x10)', 'beq x5, x6, 12', 'bne x10, x11, -8', 'lui x5, 1', 'jal ra, 2048', 'slli x12, x11, 2', 'ret']

function Encoder() {
  const [text, setText] = useState('add x9, x20, x21')
  let out: ReactNode
  try {
    out = <Fields enc={encode(text)} />
  } catch (e) {
    out = <span className="err">{(e as Error).message}</span>
  }
  return (
    <div>
      <div className="controls">
        <label style={{ flex: 1 }}>
          Instruction
          <input className="mono" value={text} onChange={(e) => setText(e.target.value)} />
        </label>
      </div>
      <div className="stepper">
        {EXAMPLES.map((x) => (
          <button key={x} type="button" className="btn small" onClick={() => setText(x)}>
            <code>{x}</code>
          </button>
        ))}
      </div>
      <div className="out">{out}</div>
      <p className="muted small">Branch and jump operands are byte offsets from the branch itself (labels need an assembler).</p>
    </div>
  )
}

function Decoder() {
  const [hex, setHex] = useState('0x00852283')
  let out: ReactNode
  try {
    const w = parseInt(hex.replace(/^0x/i, ''), 16)
    if (!/^(0x)?[0-9a-f]{1,8}$/i.test(hex.trim())) throw new Error('Enter up to 8 hex digits')
    const asm = decode(w)
    out = (
      <>
        <p>
          <strong className="mono">{asm}</strong>
        </p>
        <Fields enc={encode(asm)} />
      </>
    )
  } catch (e) {
    out = <span className="err">{(e as Error).message}</span>
  }
  return (
    <div>
      <div className="controls">
        <label>
          32-bit word (hex)
          <input className="mono" value={hex} onChange={(e) => setHex(e.target.value.trim())} size={14} />
        </label>
      </div>
      <div className="out">{out}</div>
    </div>
  )
}

export const viz: Viz[] = [
  { id: 'encode', title: 'Instruction encoder', blurb: 'Type a RISC-V instruction and see its fields, binary and hex. Covers R, I, S, B, U and J formats.', Component: Encoder },
  { id: 'decode', title: 'Instruction decoder', blurb: 'Go the other way: paste a machine-code word and get the instruction back.', Component: Decoder },
]
