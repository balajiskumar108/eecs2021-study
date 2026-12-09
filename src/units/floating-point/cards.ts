import type { Card } from '../../types'

export const cards: Card[] = [
  { front: 'IEEE-754 single layout', back: '1 sign · 8 exponent (bias 127) · 23 fraction' },
  { front: 'IEEE-754 double layout', back: '1 sign · 11 exponent (bias 1023) · 52 fraction' },
  { front: 'Normalized value formula', back: '(−1)ˢ × 1.F × 2^(E − bias)' },
  { front: 'Denormal value formula', back: '(−1)ˢ × 0.F × 2^(1 − bias), exponent field 0, fraction ≠ 0' },
  { front: 'Special values table', back: 'E=0,F=0: ±0 · E=0,F≠0: denormal · E=all 1s,F=0: ±∞ · E=all 1s,F≠0: NaN' },
  { front: 'Why a biased exponent?', back: 'Stores negative exponents without a sign bit and lets floats compare like unsigned integers.' },
  { front: 'Steps of FP addition', back: '1 align exponents (shift smaller right) · 2 add significands · 3 normalize · 4 round' },
  { front: '−0.75 in single precision', back: '1 01111110 1000… = 0xBF400000' },
  { front: 'Decimal fraction → binary', back: 'Multiply by 2 repeatedly; each integer part (0/1) is the next bit.' },
  { front: 'RISC-V FP compare and branch', back: 'flt.s x5, f1, f2 ; bne x5, x0, L (result is 0/1 in an integer register)' },
  { front: 'f0 in RISC-V', back: 'An ordinary FP register, not a hardwired zero (unlike x0).' },
  { front: 'fmv.x.w vs fmv.w.x', back: 'fmv.x.w: float bits → integer register. fmv.w.x: integer bits → float register. No conversion, just bits.' },
]
