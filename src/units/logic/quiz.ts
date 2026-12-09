import type { QuizQuestion } from '../../types'

export const quiz: QuizQuestion[] = [
  { q: 'By De Morgan, (X + Y)′ equals', choices: ['X′ + Y′', 'X′Y′', 'XY', '(XY)′'], answer: 1, why: 'Complement of an OR is the AND of complements.' },
  { q: 'X + XY simplifies to', choices: ['XY', 'Y', 'X', 'X + Y'], answer: 2, why: 'Absorption: X(1 + Y) = X.' },
  { q: 'The sum output of a full adder is', choices: ['A·B·Cin', 'A + B + Cin', 'A ⊕ B ⊕ Cin', 'AB + Cin'], answer: 2, why: 'Sum is 1 when an odd number of inputs are 1.' },
  { q: 'A 2-bit adder/subtractor computes A − B by', choices: ['A separate subtractor circuit', 'Inverting B with XORs and setting carry-in to 1', 'Inverting A', 'Shifting B'], answer: 1, why: 'That adds the 2’s complement of B.' },
  { q: 'How many select lines does an 8-to-1 multiplexer have?', choices: ['1', '2', '3', '8'], answer: 2, why: '2³ = 8.' },
  { q: 'A 3-to-8 decoder with input 101 drives which output high?', choices: ['Output 3', 'Output 5', 'Outputs 0, 2', 'All of them'], answer: 1, why: 'Exactly one output (number 5) is 1.' },
  { q: 'A JK flip-flop with J = K = 1 at a clock edge', choices: ['Holds', 'Sets', 'Resets', 'Toggles'], answer: 3, why: 'JK 11 toggles.' },
  { q: 'A latch is edge-triggered.', choices: ['True', 'False'], answer: 1, why: 'Latches are level-sensitive; flip-flops are edge-triggered.' },
  { q: 'Which SR input combination is forbidden?', choices: ['S=0, R=0', 'S=1, R=0', 'S=0, R=1', 'S=1, R=1'], answer: 3, why: 'Both outputs would be forced to the same value, and the next state is undefined.' },
  { q: 'A register is built from', choices: ['Multiplexers only', 'D flip-flops sharing a clock', 'Decoders', 'Full adders'], answer: 1, why: 'n flip-flops store n bits; a load enable is often added.' },
  { q: 'NAND is called universal because', choices: ['It is the fastest gate', 'Any Boolean function can be built from NANDs alone', 'It uses no transistors', 'It never has delay'], answer: 1, why: 'NOT, AND and OR can all be made from NAND (same for NOR).' },
  { q: 'The carry-out of a full adder is the majority function AB + AC + BC.', choices: ['True', 'False'], answer: 0, why: 'Carry is 1 when at least two of the three inputs are 1.' },
]
