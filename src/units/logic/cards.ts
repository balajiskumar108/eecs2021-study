import type { Card } from '../../types'

export const cards: Card[] = [
  { front: 'De Morgan’s laws', back: '(XY)′ = X′ + Y′ and (X + Y)′ = X′Y′' },
  { front: 'Absorption', back: 'X + XY = X and X(X + Y) = X' },
  { front: 'Consensus theorem', back: 'XY + X′Z + YZ = XY + X′Z' },
  { front: 'Duality principle', back: 'Swap AND ↔ OR and 0 ↔ 1 in a valid identity and it stays valid.' },
  { front: 'Full adder equations', back: 'S = A ⊕ B ⊕ Cin; Cout = AB + Cin(A ⊕ B)' },
  { front: 'Adder/subtractor trick', back: 'XOR each B bit with SUB and set Cin = SUB: computes A + B′ + 1 = A − B.' },
  { front: 'Decoder', back: 'n inputs, 2ⁿ outputs, exactly one output is 1.' },
  { front: 'Multiplexer', back: '2ˢ data inputs, s select lines, one output = the selected input.' },
  { front: 'Latch vs flip-flop', back: 'Latch: level-sensitive (transparent while enabled). Flip-flop: changes only on a clock edge.' },
  { front: 'JK truth table', back: '00 hold · 01 reset · 10 set · 11 toggle' },
  { front: 'T and D flip-flops', back: 'D: Q⁺ = D. T: Q⁺ = T ⊕ Q (toggle when T = 1).' },
  { front: 'Ripple vs synchronous counter', back: 'Ripple: each FF clocked by the previous one (simple, slow, glitches). Synchronous: all FFs share the clock.' },
  { front: 'Sum of products from a truth table', back: 'One AND term (minterm) for each row where F = 1, ORed together.' },
]
