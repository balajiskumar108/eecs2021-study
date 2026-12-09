// In-order 5-stage pipeline timing (IF ID EX MEM WB), as taught in Module 7.
//
// Without forwarding a value written in WB can be read in ID of the same cycle
// (write first half, read second half), so a consumer's EX must come at least
// 3 cycles after the producer's EX. With forwarding an ALU result reaches the
// next EX directly (gap 1); a load's value is ready after MEM (gap 2: the
// load-use stall).

export type Instr = { text: string; op: string; dest: number | null; srcs: number[]; isLoad: boolean }

export const STAGES = ['IF', 'ID', 'EX', 'MEM', 'WB'] as const

export function parseProgram(src: string): Instr[] {
  return src
    .split('\n')
    .map((l) => l.split('#')[0].split('//')[0].trim())
    .filter(Boolean)
    .map(parseInstr)
}

const regNum = (r: string) => {
  const m = /^x(\d+)$/i.exec(r.trim())
  if (!m) throw new Error(`Use x0–x31 register names (got "${r.trim()}")`)
  return +m[1]
}

export function parseInstr(line: string): Instr {
  const [op, ...rest] = line.replace(',', ' ').split(/\s+/)
  const args = line.slice(op.length).split(',').map((a) => a.trim()).filter(Boolean)
  const o = op.toLowerCase()
  void rest
  const mem = (a: string) => {
    const m = /\((x\d+)\)/i.exec(a)
    if (!m) throw new Error(`Expected offset(reg) in "${line}"`)
    return regNum(m[1])
  }
  const nz = (r: number) => (r === 0 ? null : r)
  if (/^(lw|ld|lh|lb|lbu|lhu|flw)$/.test(o)) return { text: line, op: o, dest: nz(regNum(args[0])), srcs: [mem(args[1])], isLoad: true }
  if (/^(sw|sd|sh|sb)$/.test(o)) return { text: line, op: o, dest: null, srcs: [regNum(args[0]), mem(args[1])], isLoad: false }
  if (/^(beq|bne|blt|bge|bltu|bgeu)$/.test(o)) return { text: line, op: o, dest: null, srcs: [regNum(args[0]), regNum(args[1])], isLoad: false }
  if (/i$/.test(o) && args.length === 3) return { text: line, op: o, dest: nz(regNum(args[0])), srcs: [regNum(args[1])], isLoad: false }
  if (args.length === 3) return { text: line, op: o, dest: nz(regNum(args[0])), srcs: [regNum(args[1]), regNum(args[2])], isLoad: false }
  throw new Error(`Can't read "${line}"`)
}

export type Row = { instr: Instr; ex: number; stalls: number; reason: string | null; cells: (string | null)[] }
export type Schedule = { rows: Row[]; totalCycles: number; stalls: number; idealCycles: number; sequentialCycles: number }

export function schedule(prog: Instr[], forwarding: boolean): Schedule {
  const rows: Row[] = []
  let prevEx = 2 // so the first instruction's EX is cycle 3
  prog.forEach((ins, i) => {
    let ex = prevEx + 1
    let reason: string | null = null
    for (const src of ins.srcs) {
      if (src === 0) continue
      // Most recent earlier writer of this register.
      for (let j = i - 1; j >= 0; j--) {
        const p = rows[j]
        if (p.instr.dest !== src) continue
        const gap = forwarding ? (p.instr.isLoad ? 2 : 1) : 3
        if (p.ex + gap > ex) {
          ex = p.ex + gap
          reason = `x${src} from "${p.instr.text}"${forwarding && p.instr.isLoad ? ' (load-use)' : ''}`
        }
        break
      }
    }
    const stalls = ex - (prevEx + 1)
    rows.push({ instr: ins, ex, stalls, reason: stalls > 0 ? reason : null, cells: [] })
    prevEx = ex
  })
  const total = rows.length ? rows[rows.length - 1].ex + 2 : 0
  for (const r of rows) {
    const cells: (string | null)[] = Array(total).fill(null)
    const ifc = r.ex - 2 - r.stalls // fetch happens before the stall bubbles
    cells[ifc - 1] = 'IF'
    for (let s = 0; s < r.stalls; s++) cells[ifc + s] = 'stall'
    cells[r.ex - 2] = 'ID'
    cells[r.ex - 1] = 'EX'
    cells[r.ex] = 'MEM'
    cells[r.ex + 1] = 'WB'
    r.cells = cells
  }
  return {
    rows,
    totalCycles: total,
    stalls: rows.reduce((s, r) => s + r.stalls, 0),
    idealCycles: prog.length ? prog.length + 4 : 0,
    sequentialCycles: prog.length * 5,
  }
}

// ---- Branch prediction ----

export type Predictor = '1-bit' | '2-bit'

/** Simulate one branch's predictor over a taken/not-taken history. 2-bit states: 0,1 predict not taken; 2,3 predict taken. */
export function predict(kind: Predictor, outcomes: boolean[], initialTaken = true) {
  let state = kind === '1-bit' ? (initialTaken ? 1 : 0) : initialTaken ? 3 : 0
  return outcomes.map((taken) => {
    const prediction = kind === '1-bit' ? state === 1 : state >= 2
    const before = state
    if (kind === '1-bit') state = taken ? 1 : 0
    else state = taken ? Math.min(3, state + 1) : Math.max(0, state - 1)
    return { taken, prediction, correct: prediction === taken, before, after: state }
  })
}

/** Outcomes of a loop's back-branch: taken (iterations − 1) times then not taken, repeated. */
export function loopPattern(iterations: number, repeats: number): boolean[] {
  const one = [...Array(iterations - 1).fill(true), false]
  return Array.from({ length: repeats }, () => one).flat()
}
