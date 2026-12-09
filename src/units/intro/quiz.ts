import type { QuizQuestion } from '../../types'

export const quiz: QuizQuestion[] = [
  { q: 'Which is part of the instruction set architecture?', choices: ['Cache size', 'Pipeline depth', 'The number of general-purpose registers', 'Number of ALUs'], answer: 2, why: 'Registers are visible to the programmer, so they are part of the ISA. The rest are organization.' },
  { q: 'The architecture is best described as…', choices: ['How the hardware is wired', 'The contract between hardware and software', 'The compiler', 'The operating system'], answer: 1, why: 'The slides: “Architecture is the contract between hardware and software.”' },
  { q: 'A 4 GHz clock has a period of', choices: ['4 ns', '0.25 ns', '2.5 ns', '0.4 ns'], answer: 1, why: '1 / 4×10⁹ s = 0.25×10⁻⁹ s.' },
  { q: 'Which component directs the datapath, memory and I/O?', choices: ['Control', 'Cache', 'ALU', 'Register file'], answer: 0, why: 'The CPU is datapath (does the operations) plus control (tells it what to do).' },
  { q: 'Main memory (DRAM) is non-volatile.', choices: ['True', 'False'], answer: 1, why: 'DRAM loses its contents when power is off. Disk and flash are non-volatile.' },
  { q: 'Caches are an example of which great idea?', choices: ['Redundancy', 'Prediction', 'Hierarchy of memories', 'Abstraction'], answer: 2, why: 'Small fast memory close to the CPU, backed by larger slower memory.' },
  { q: 'The translation from assembly language to machine code is done by the', choices: ['Compiler', 'Assembler', 'Loader', 'Linker'], answer: 1, why: 'Compiler: HLL → assembly. Assembler: assembly → machine code.' },
  { q: 'The “power wall” refers to', choices: ['Running out of memory bandwidth', 'The limit on how much heat a chip can dissipate', 'Battery capacity', 'The end of Moore’s law'], answer: 1, why: 'Higher clock rates mean more power and heat; cooling hit a practical limit.' },
  { q: 'Moore’s Law says transistor counts double roughly every', choices: ['6 months', '2 years', '5 years', '10 years'], answer: 1, why: 'About every two years.' },
]
