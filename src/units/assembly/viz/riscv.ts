// RV32I/RV64I subset encoder and decoder for the instruction-format visualizer.

export type Format = 'R' | 'I' | 'S' | 'B' | 'U' | 'J'
export type Field = { name: string; bits: string; note?: string }
export type Encoded = { text: string; format: Format; fields: Field[]; word: number; hex: string; binary: string }

type Spec = { format: Format; opcode: number; funct3?: number; funct7?: number; shift?: boolean; load?: boolean }

const OP = 0b0110011, OPIMM = 0b0010011, LOAD = 0b0000011, STORE = 0b0100011, BRANCH = 0b1100011
const JALR = 0b1100111, JAL = 0b1101111, LUI = 0b0110111, AUIPC = 0b0010111

export const SPECS: Record<string, Spec> = {
  add: { format: 'R', opcode: OP, funct3: 0, funct7: 0 },
  sub: { format: 'R', opcode: OP, funct3: 0, funct7: 0x20 },
  sll: { format: 'R', opcode: OP, funct3: 1, funct7: 0 },
  slt: { format: 'R', opcode: OP, funct3: 2, funct7: 0 },
  sltu: { format: 'R', opcode: OP, funct3: 3, funct7: 0 },
  xor: { format: 'R', opcode: OP, funct3: 4, funct7: 0 },
  srl: { format: 'R', opcode: OP, funct3: 5, funct7: 0 },
  sra: { format: 'R', opcode: OP, funct3: 5, funct7: 0x20 },
  or: { format: 'R', opcode: OP, funct3: 6, funct7: 0 },
  and: { format: 'R', opcode: OP, funct3: 7, funct7: 0 },
  mul: { format: 'R', opcode: OP, funct3: 0, funct7: 1 },
  div: { format: 'R', opcode: OP, funct3: 4, funct7: 1 },
  rem: { format: 'R', opcode: OP, funct3: 6, funct7: 1 },
  addi: { format: 'I', opcode: OPIMM, funct3: 0 },
  slti: { format: 'I', opcode: OPIMM, funct3: 2 },
  xori: { format: 'I', opcode: OPIMM, funct3: 4 },
  ori: { format: 'I', opcode: OPIMM, funct3: 6 },
  andi: { format: 'I', opcode: OPIMM, funct3: 7 },
  slli: { format: 'I', opcode: OPIMM, funct3: 1, funct7: 0, shift: true },
  srli: { format: 'I', opcode: OPIMM, funct3: 5, funct7: 0, shift: true },
  srai: { format: 'I', opcode: OPIMM, funct3: 5, funct7: 0x20, shift: true },
  lb: { format: 'I', opcode: LOAD, funct3: 0, load: true },
  lh: { format: 'I', opcode: LOAD, funct3: 1, load: true },
  lw: { format: 'I', opcode: LOAD, funct3: 2, load: true },
  ld: { format: 'I', opcode: LOAD, funct3: 3, load: true },
  lbu: { format: 'I', opcode: LOAD, funct3: 4, load: true },
  lhu: { format: 'I', opcode: LOAD, funct3: 5, load: true },
  jalr: { format: 'I', opcode: JALR, funct3: 0, load: true },
  sb: { format: 'S', opcode: STORE, funct3: 0 },
  sh: { format: 'S', opcode: STORE, funct3: 1 },
  sw: { format: 'S', opcode: STORE, funct3: 2 },
  sd: { format: 'S', opcode: STORE, funct3: 3 },
  beq: { format: 'B', opcode: BRANCH, funct3: 0 },
  bne: { format: 'B', opcode: BRANCH, funct3: 1 },
  blt: { format: 'B', opcode: BRANCH, funct3: 4 },
  bge: { format: 'B', opcode: BRANCH, funct3: 5 },
  bltu: { format: 'B', opcode: BRANCH, funct3: 6 },
  bgeu: { format: 'B', opcode: BRANCH, funct3: 7 },
  lui: { format: 'U', opcode: LUI },
  auipc: { format: 'U', opcode: AUIPC },
  jal: { format: 'J', opcode: JAL },
}

const ABI = ['zero', 'ra', 'sp', 'gp', 'tp', 't0', 't1', 't2', 's0', 's1', 'a0', 'a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7',
  's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10', 's11', 't3', 't4', 't5', 't6']

export function reg(name: string): number {
  const n = name.trim().toLowerCase()
  if (n === 'fp') return 8
  const m = /^x(\d{1,2})$/.exec(n)
  if (m && +m[1] < 32) return +m[1]
  const i = ABI.indexOf(n)
  if (i >= 0) return i
  throw new Error(`Unknown register "${name.trim()}"`)
}

function imm(text: string): number {
  const t = text.trim().toLowerCase()
  const v = /^-?0x[0-9a-f]+$/.test(t) ? (t.startsWith('-') ? -parseInt(t.slice(1), 16) : parseInt(t, 16)) : /^-?\d+$/.test(t) ? parseInt(t, 10) : NaN
  if (Number.isNaN(v)) throw new Error(`"${text.trim()}" is not a number`)
  return v
}

function range(v: number, lo: number, hi: number, what: string) {
  if (v < lo || v > hi) throw new Error(`${what} ${v} is out of range (${lo} to ${hi})`)
}

const bits = (v: number, n: number) => ((v >>> 0) & (n === 32 ? 0xffffffff : (1 << n) - 1)).toString(2).padStart(n, '0')
const bit = (v: number, i: number) => (v >> i) & 1
const slice = (v: number, hi: number, lo: number) => (v >> lo) & ((1 << (hi - lo + 1)) - 1)

/** Expand the few pseudo-instructions that map to one real instruction. */
function expand(line: string): string {
  const t = line.trim().replace(/\s+/g, ' ').toLowerCase()
  if (t === 'nop') return 'addi x0, x0, 0'
  if (t === 'ret') return 'jalr x0, 0(x1)'
  let m = /^mv (\w+), ?(\w+)$/.exec(t)
  if (m) return `addi ${m[1]}, ${m[2]}, 0`
  m = /^not (\w+), ?(\w+)$/.exec(t)
  if (m) return `xori ${m[1]}, ${m[2]}, -1`
  m = /^j (-?\w+)$/.exec(t)
  if (m) return `jal x0, ${m[1]}`
  return t
}

export function encode(line: string): Encoded {
  const text = expand(line.split('#')[0])
  const sp = text.indexOf(' ')
  const mn = sp < 0 ? text : text.slice(0, sp)
  if (mn === 'ecall') return finish('ecall', 'I', [f('imm[11:0]', 0, 12), f('rs1', 0, 5), f('funct3', 0, 3), f('rd', 0, 5), f('opcode', 0b1110011, 7)])
  const spec = SPECS[mn]
  if (!spec) throw new Error(`Unsupported instruction "${mn}". Try add, addi, lw, sw, beq, lui, jal…`)
  const args = sp < 0 ? [] : text.slice(sp + 1).split(',').map((a) => a.trim())
  const op = f('opcode', spec.opcode, 7)

  // "rd, off(rs1)" form for loads and jalr; "rd, rs1, imm" also accepted for jalr.
  const memArg = (a: string) => {
    const m = /^(-?\w+)\((\w+)\)$/.exec(a)
    if (!m) throw new Error(`Expected offset(register), got "${a}"`)
    return { off: imm(m[1]), base: reg(m[2]) }
  }
  const need = (n: number) => {
    if (args.length !== n) throw new Error(`${mn} takes ${n} operands`)
  }

  switch (spec.format) {
    case 'R': {
      need(3)
      const [rd, rs1, rs2] = args.map(reg)
      return finish(text, 'R', [f('funct7', spec.funct7!, 7), f('rs2', rs2, 5), f('rs1', rs1, 5), f('funct3', spec.funct3!, 3), f('rd', rd, 5), op])
    }
    case 'I': {
      let rd: number, rs1: number, v: number
      if (spec.load) {
        if (args.length === 3) {
          rd = reg(args[0]); rs1 = reg(args[1]); v = imm(args[2])
        } else {
          need(2)
          rd = reg(args[0]); const m = memArg(args[1]); rs1 = m.base; v = m.off
        }
      } else {
        need(3)
        rd = reg(args[0]); rs1 = reg(args[1]); v = imm(args[2])
      }
      if (spec.shift) {
        range(v, 0, 63, 'Shift amount')
        return finish(text, 'I', [f('funct7', spec.funct7!, 7, 'imm[11:5]'), f('shamt', v, 5), f('rs1', rs1, 5), f('funct3', spec.funct3!, 3), f('rd', rd, 5), op])
      }
      range(v, -2048, 2047, 'Immediate')
      return finish(text, 'I', [f('imm[11:0]', v, 12, `${v}`), f('rs1', rs1, 5), f('funct3', spec.funct3!, 3), f('rd', rd, 5), op])
    }
    case 'S': {
      need(2)
      const rs2 = reg(args[0])
      const m = memArg(args[1])
      range(m.off, -2048, 2047, 'Offset')
      return finish(text, 'S', [f('imm[11:5]', slice(m.off, 11, 5), 7), f('rs2', rs2, 5), f('rs1', m.base, 5), f('funct3', spec.funct3!, 3), f('imm[4:0]', slice(m.off, 4, 0), 5), op])
    }
    case 'B': {
      need(3)
      const rs1 = reg(args[0]), rs2 = reg(args[1]), v = imm(args[2])
      range(v, -4096, 4094, 'Branch offset')
      if (v % 2) throw new Error('Branch offsets are multiples of 2 (bit 0 is implicit)')
      return finish(text, 'B', [
        f('imm[12|10:5]', (bit(v, 12) << 6) | slice(v, 10, 5), 7),
        f('rs2', rs2, 5), f('rs1', rs1, 5), f('funct3', spec.funct3!, 3),
        f('imm[4:1|11]', (slice(v, 4, 1) << 1) | bit(v, 11), 5), op,
      ])
    }
    case 'U': {
      need(2)
      const rd = reg(args[0]), v = imm(args[1])
      range(v, 0, 0xfffff, 'Upper immediate')
      return finish(text, 'U', [f('imm[31:12]', v, 20, `${v} → ${v} × 4096 = ${v * 4096}`), f('rd', rd, 5), op])
    }
    case 'J': {
      const [rdText, offText] = args.length === 1 ? ['x1', args[0]] : args
      if (args.length > 2 || args.length === 0) throw new Error('jal takes rd, offset')
      const rd = reg(rdText), v = imm(offText)
      range(v, -(1 << 20), (1 << 20) - 2, 'Jump offset')
      if (v % 2) throw new Error('Jump offsets are multiples of 2 (bit 0 is implicit)')
      const enc = (bit(v, 20) << 19) | (slice(v, 10, 1) << 9) | (bit(v, 11) << 8) | slice(v, 19, 12)
      return finish(text, 'J', [f('imm[20|10:1|11|19:12]', enc, 20, `offset ${v}`), f('rd', rd, 5), op])
    }
  }
}

function f(name: string, value: number, width: number, note?: string): Field {
  return { name, bits: bits(value, width), note: note ?? (name === 'opcode' ? undefined : `${(value >>> 0) & ((1 << width) - 1 || 0xffffffff)}`) }
}

function finish(text: string, format: Format, fields: Field[]): Encoded {
  const binary = fields.map((x) => x.bits).join('')
  if (binary.length !== 32) throw new Error(`internal: ${binary.length} bits`)
  const word = parseInt(binary, 2) >>> 0
  return { text, format, fields, word, hex: '0x' + word.toString(16).toUpperCase().padStart(8, '0'), binary }
}

const sext = (v: number, width: number) => (v << (32 - width)) >> (32 - width)

/** Decode a 32-bit word back to assembly text (subset above). */
export function decode(word: number): string {
  const w = word >>> 0
  const opcode = w & 0x7f, rd = slice(w, 11, 7), f3 = slice(w, 14, 12), rs1 = slice(w, 19, 15), rs2 = slice(w, 24, 20), f7 = w >>> 25
  if (w === 0x73) return 'ecall'
  const find = (pred: (s: Spec) => boolean) => Object.entries(SPECS).find(([, s]) => s.opcode === opcode && pred(s))?.[0]
  const x = (r: number) => `x${r}`
  switch (opcode) {
    case OP: { const mn = find((s) => s.funct3 === f3 && s.funct7 === f7); if (mn) return `${mn} ${x(rd)}, ${x(rs1)}, ${x(rs2)}`; break }
    case OPIMM: {
      if (f3 === 1 || f3 === 5) { const mn = find((s) => s.funct3 === f3 && s.funct7 === (f7 & 0x7e)); if (mn) return `${mn} ${x(rd)}, ${x(rs1)}, ${slice(w, 25, 20)}` }
      const mn = find((s) => s.funct3 === f3 && !s.shift); if (mn) return `${mn} ${x(rd)}, ${x(rs1)}, ${sext(w >>> 20, 12)}`; break
    }
    case LOAD: case JALR: { const mn = find((s) => s.funct3 === f3); if (mn) return `${mn} ${x(rd)}, ${sext(w >>> 20, 12)}(${x(rs1)})`; break }
    case STORE: { const mn = find((s) => s.funct3 === f3); if (mn) return `${mn} ${x(rs2)}, ${sext((f7 << 5) | rd, 12)}(${x(rs1)})`; break }
    case BRANCH: {
      const off = sext((bit(w, 31) << 12) | (bit(w, 7) << 11) | (slice(w, 30, 25) << 5) | (slice(w, 11, 8) << 1), 13)
      const mn = find((s) => s.funct3 === f3); if (mn) return `${mn} ${x(rs1)}, ${x(rs2)}, ${off}`; break
    }
    case LUI: return `lui ${x(rd)}, ${w >>> 12}`
    case AUIPC: return `auipc ${x(rd)}, ${w >>> 12}`
    case JAL: {
      const off = sext((bit(w, 31) << 20) | (slice(w, 19, 12) << 12) | (bit(w, 20) << 11) | (slice(w, 30, 21) << 1), 21)
      return `jal ${x(rd)}, ${off}`
    }
  }
  throw new Error('Not an instruction this tool knows')
}
