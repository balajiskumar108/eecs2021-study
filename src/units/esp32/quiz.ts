import type { QuizQuestion } from '../../types'

export const quiz: QuizQuestion[] = [
  { q: 'The ESP32-C3 implements which ISA?', choices: ['RV64GC', 'RV32IMC', 'ARMv7', 'RV32IMAFD'], answer: 1, why: '32-bit integer base with M and C extensions.' },
  { q: 'Clock period at 160 MHz', choices: ['1.6 ns', '6.25 ns', '62.5 ns', '0.625 ns'], answer: 1, why: '1 / 160×10⁶ s.' },
  { q: 'How many pipeline stages does the ESP32-C3 core have?', choices: ['3', '4', '5', '7'], answer: 1, why: 'The datasheet says four-stage; the course pipeline has five.' },
  { q: 'The ESP32-C3 cache is 16 KB, 8-way, with 32-byte blocks. How many sets?', choices: ['512', '64', '128', '32'], answer: 1, why: '512 lines / 8 ways.' },
  { q: 'The ESP32-C3 has a hardware floating-point unit.', choices: ['True', 'False'], answer: 1, why: 'Only an integer multiplier and divider are listed; FP is done in software.' },
  { q: 'What does the “C” in RV32IMC add?', choices: ['Cache instructions', '16-bit compressed instructions', 'Complex numbers', 'Coherence'], answer: 1, why: 'Shorter encodings of common instructions for smaller code.' },
  { q: 'Moving lab code from 64-bit to the 32-bit board, `ld` becomes', choices: ['lb', 'lh', 'lw', 'lui'], answer: 2, why: 'Registers are 32 bits, so words are the natural load.' },
  { q: 'CoreMark is an example of', choices: ['Measuring performance with a benchmark', 'A cache policy', 'A power mode', 'An instruction format'], answer: 0, why: 'A standard benchmark score instead of raw clock rate.' },
]
