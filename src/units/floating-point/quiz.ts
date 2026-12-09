import type { QuizQuestion } from '../../types'

export const quiz: QuizQuestion[] = [
  { q: 'Single precision has how many exponent bits?', choices: ['7', '8', '11', '23'], answer: 1, why: '1 sign + 8 exponent + 23 fraction.' },
  { q: 'The single-precision bias is', choices: ['127', '128', '255', '1023'], answer: 0, why: 'Double uses 1023.' },
  { q: 'Exponent field all 1s with a non-zero fraction is', choices: ['Infinity', 'NaN', 'Denormal', 'Zero'], answer: 1, why: 'Fraction 0 would be ±∞.' },
  { q: '1.0 in single precision is', choices: ['0x00000001', '0x3F800000', '0x40000000', '0x7F800000'], answer: 1, why: 'E = 127 = 01111111, fraction 0 → 0 01111111 000… = 0x3F800000.' },
  { q: 'Why is 0.1 + 0.2 ≠ 0.3 in floating point?', choices: ['A hardware bug', '0.1 and 0.2 repeat forever in binary and are rounded', 'Overflow', 'Denormals'], answer: 1, why: 'Finite bits can’t hold a repeating binary fraction exactly.' },
  { q: 'The first step of FP addition is', choices: ['Normalize', 'Round', 'Align exponents', 'Add significands'], answer: 2, why: 'Align → add → normalize → round.' },
  { q: 'Exponent field 130 in single precision means an actual exponent of', choices: ['130', '3', '−3', '2'], answer: 1, why: '130 − 127.' },
  { q: 'In double precision, the exponent field for ±∞ is 255.', choices: ['True', 'False'], answer: 1, why: 'Double has 11 exponent bits, so all 1s is 2047. (The slides repeat 255 by mistake.)' },
  { q: '`feq.s x5, f1, f2` puts its result in', choices: ['f5', 'x5', 'A condition flag', 'Memory'], answer: 1, why: 'FP compares write 0 or 1 to an integer register; branch on it with beq/bne.' },
  { q: 'Which instruction loads a single-precision float?', choices: ['lw', 'flw', 'fld', 'fmv.w.x'], answer: 1, why: 'fld loads a double; fmv moves bits between register files.' },
  { q: 'What does the hidden bit buy you?', choices: ['A larger exponent', 'One extra bit of precision for free', 'A sign bit', 'NaN support'], answer: 1, why: 'Normalized numbers always start with 1, so it isn’t stored.' },
  { q: 'FP addition typically completes in one clock cycle like integer add.', choices: ['True', 'False'], answer: 1, why: 'Its steps (align, add, normalize, round) take several cycles, raising CPI.' },
]
