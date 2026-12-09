import type { Card } from '../../types'

export const cards: Card[] = [
  { front: 'Decimal → binary method', back: 'Repeated division by 2; read remainders bottom to top. (Or subtract the largest power of 2 that fits.)' },
  { front: 'Binary → hex shortcut', back: 'Group bits in 4s from the right; each group is one hex digit. Octal: groups of 3.' },
  { front: '2’s complement negation', back: 'Invert every bit, then add 1.' },
  { front: '−3 in 4 bits: S&M, 1’s, 2’s?', back: 'S&M 1011 · 1’s 1100 · 2’s 1101' },
  { front: 'n-bit 2’s complement range', back: '−2ⁿ⁻¹ to 2ⁿ⁻¹ − 1. 8 bits: −128 … 127. 12 bits: −2048 … 2047.' },
  { front: 'Detect signed overflow', back: 'Both operands have the same sign and the result has the other sign. Equivalently, carry into the sign bit ≠ carry out.' },
  { front: 'Sign extension', back: 'Copy the sign (leftmost) bit into all new higher bits, which keeps the value the same.' },
  { front: 'Why 2’s complement?', back: 'One zero, and subtraction is addition: a − b = a + (−b), so one adder does both.' },
  { front: 'Shift-and-add multiply', back: 'For each 1 in the multiplier at position k, add the multiplicand shifted left by k.' },
  { front: '0xFF in decimal (unsigned / signed 8-bit)', back: '255 unsigned; −1 as 8-bit 2’s complement.' },
  { front: 'Value of a 2’s complement pattern with top bit 1', back: '−2ⁿ⁻¹ plus the value of the remaining bits. 1110 = −8 + 6 = −2.' },
  { front: 'A5 + 78 in hex', back: '11D (5+8 = D; A+7 = 17 = 0x11).' },
]
