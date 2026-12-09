import { eq, type Check } from '../../../lib/check'
import { rippleAdd, runFlipFlop } from './logic'

export const checks: Check[] = [
  { name: '5 − 3 = 2 (0010) with carry out 1', run: () => { const r = rippleAdd(5, 3, 4, true); eq(r.sum, 0b0010); eq(r.carryOut, 1); eq(r.overflow, false) } },
  { name: '3 − 5 = −2 (1110)', run: () => { const r = rippleAdd(3, 5, 4, true); eq(r.sum, 0b1110); eq(r.signed, -2) } },
  { name: '11010 + 11100 = 110110 (slide 15)', run: () => { const r = rippleAdd(0b11010, 0b11100, 5, false); eq(r.carryOut * 32 + r.sum, 0b110110) } },
  { name: '7 + 1 overflows in 4-bit signed', run: () => eq(rippleAdd(7, 1, 4, false).overflow, true) },
  { name: 'Exhaustive 4-bit add/sub matches arithmetic', run: () => { for (let a = 0; a < 16; a++) for (let b = 0; b < 16; b++) { eq(rippleAdd(a, b, 4, false).sum, (a + b) & 15); eq(rippleAdd(a, b, 4, true).sum, (a - b) & 15) } } },
  { name: 'JK: J=K=1 toggles', run: () => eq(runFlipFlop('JK', [[1, 1], [1, 1], [1, 0], [0, 1], [0, 0]]), [1, 0, 1, 0, 0]) },
  { name: 'T flip-flop divides the clock by 2', run: () => eq(runFlipFlop('T', [[1, 0], [1, 0], [1, 0], [1, 0]]), [1, 0, 1, 0]) },
]
