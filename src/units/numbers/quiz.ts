import type { QuizQuestion } from '../../types'

export const quiz: QuizQuestion[] = [
  { q: '(2F)₁₆ in decimal is', choices: ['32', '47', '215', '45'], answer: 1, why: '2 × 16 + 15 = 47.' },
  { q: '45 in binary is', choices: ['101101', '110101', '101011', '100101'], answer: 0, why: '32 + 8 + 4 + 1.' },
  { q: '`1101 0110`₂ in hex is', choices: ['B6', 'D6', 'D9', '6D'], answer: 1, why: '1101 = D, 0110 = 6.' },
  { q: 'The 4-bit 2’s complement of 3 (that is, −3) is', choices: ['1011', '1100', '1101', '0011'], answer: 2, why: 'Invert 0011 → 1100, add 1 → 1101. (1011 is sign and magnitude.)' },
  { q: 'Which scheme has a single representation of zero?', choices: ['Sign and magnitude', '1’s complement', '2’s complement', 'All of them'], answer: 2, why: 'S&M and 1’s complement both have +0 and −0.' },
  { q: 'Range of an 8-bit 2’s complement number', choices: ['−127 … 127', '−128 … 127', '0 … 255', '−128 … 128'], answer: 1, why: '−2⁷ to 2⁷ − 1.' },
  { q: '`1110` read as 4-bit 2’s complement is', choices: ['14', '−6', '−2', '−1'], answer: 2, why: '−8 + 4 + 2 = −2.' },
  { q: 'Adding two negative 2’s complement numbers and getting a positive result means', choices: ['A carry out', 'Overflow', 'The answer is correct', 'Underflow of the exponent'], answer: 1, why: 'Same-sign operands with a different-sign result is signed overflow.' },
  { q: 'Sign-extending the 4-bit value 1010 to 8 bits gives 00001010.', choices: ['True', 'False'], answer: 1, why: 'Copy the sign bit (1): 11111010. Zero-extension would give 00001010.' },
  { q: 'Shifting a binary number left by 3 positions', choices: ['Divides by 3', 'Multiplies by 3', 'Multiplies by 8', 'Divides by 8'], answer: 2, why: 'Each left shift multiplies by 2; 2³ = 8.' },
  { q: '(1327)₈ in decimal', choices: ['727', '1327', '663', '919'], answer: 0, why: '512 + 192 + 16 + 7.' },
  { q: 'Why do computers use 2’s complement?', choices: ['It uses fewer bits', 'Subtraction becomes addition with one adder, and there is one zero', 'It is easier for humans to read', 'It allows fractions'], answer: 1, why: 'a − b = a + (−b) on the same adder, no special-case for −0.' },
]
