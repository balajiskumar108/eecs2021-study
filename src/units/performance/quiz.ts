import type { QuizQuestion } from '../../types'

export const quiz: QuizQuestion[] = [
  { q: 'CPU time equals', choices: ['IC × CPI × clock rate', 'IC × CPI / clock rate', 'IC / (CPI × clock rate)', 'CPI × clock period'], answer: 1, why: 'Equivalently IC × CPI × clock period.' },
  { q: 'Instruction count is determined by', choices: ['Clock rate only', 'Program, compiler and ISA', 'Cache size', 'Technology'], answer: 1, why: 'The hardware implementation doesn’t change how many instructions the program has (for a fixed ISA).' },
  { q: '1,000,000 instructions, CPI 2, 1 GHz. CPU time?', choices: ['0.5 ms', '1 ms', '2 ms', '2 s'], answer: 2, why: '10⁶ × 2 / 10⁹ = 2×10⁻³ s.' },
  { q: '70% of instructions take 1 cycle and 30% take 3. Average CPI?', choices: ['1.3', '1.6', '2.0', '2.4'], answer: 1, why: '0.7 + 0.9.' },
  { q: 'A: 250 ps, CPI 2.0. B: 500 ps, CPI 1.2. Same IC.', choices: ['A is 1.2× faster', 'B is 1.2× faster', 'B is 2× faster', 'Same speed'], answer: 0, why: 'A: 500 ps per instruction, B: 600 ps.' },
  { q: 'A higher clock rate always means better performance.', choices: ['True', 'False'], answer: 1, why: 'CPI or instruction count can go up and cancel the gain.' },
  { q: 'If X takes 10 s and Y takes 15 s, X is', choices: ['1.5× faster', '0.67× faster', '5× faster', '1.33× faster'], answer: 0, why: 'Time_Y / Time_X = 15/10.' },
  { q: 'Amdahl’s law with p = 0.5 and infinite processors gives a speedup of', choices: ['∞', '2', '0.5', '1'], answer: 1, why: '1 / (1 − 0.5) = 2.' },
  { q: 'Sequence 2 has more instructions than sequence 1 but fewer cycles. Which runs faster on the same machine?', choices: ['Sequence 1', 'Sequence 2', 'Same', 'Can’t tell'], answer: 1, why: 'Same clock, so fewer cycles means less time. IC alone is misleading.' },
  { q: 'Adding more processors to a server mainly improves', choices: ['Response time of one task', 'Throughput', 'CPI', 'Clock rate'], answer: 1, why: 'More tasks finish per second; a single task isn’t faster unless it’s parallel.' },
]
