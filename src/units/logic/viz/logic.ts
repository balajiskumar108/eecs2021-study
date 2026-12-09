export type BitStep = { i: number; a: number; b: number; bIn: number; cin: number; sum: number; cout: number }

/** n-bit ripple-carry adder/subtractor: subtract feeds B through XOR gates and sets carry-in to 1 (2's complement). */
export function rippleAdd(a: number, b: number, bits: number, subtract: boolean) {
  const mask = 2 ** bits - 1
  const A = a & mask, B = b & mask
  const steps: BitStep[] = []
  let c = subtract ? 1 : 0
  let sum = 0
  for (let i = 0; i < bits; i++) {
    const ai = (A >> i) & 1
    const bi = (B >> i) & 1
    const bIn = subtract ? bi ^ 1 : bi
    const s = ai ^ bIn ^ c
    const cout = (ai & bIn) | (c & (ai ^ bIn))
    steps.push({ i, a: ai, b: bi, bIn, cin: c, sum: s, cout })
    sum |= s << i
    c = cout
  }
  const carryOut = c
  // Signed overflow: carry into the sign bit differs from carry out of it.
  const overflow = steps[bits - 1].cin !== steps[bits - 1].cout
  const signed = sum & (1 << (bits - 1)) ? sum - 2 ** bits : sum
  return { steps, sum, carryOut, overflow, signed }
}

export type FF = 'D' | 'JK' | 'T' | 'SR'

/** Next state of an edge-triggered flip-flop. Returns null for the forbidden SR input S=R=1. */
export function nextState(kind: FF, q: number, a: number, b = 0): number | null {
  switch (kind) {
    case 'D': return a
    case 'T': return a ? q ^ 1 : q
    case 'JK': return a && b ? q ^ 1 : a ? 1 : b ? 0 : q
    case 'SR': return a && b ? null : a ? 1 : b ? 0 : q
  }
}

/** Run a flip-flop over a list of inputs sampled at successive rising edges. */
export function runFlipFlop(kind: FF, inputs: [number, number][], q0 = 0): (number | null)[] {
  const out: (number | null)[] = []
  let q: number | null = q0
  for (const [a, b] of inputs) {
    q = q === null ? null : nextState(kind, q, a, b)
    out.push(q)
  }
  return out
}
