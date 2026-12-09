import type { QuizQuestion } from '../../types'

export const quiz: QuizQuestion[] = [
  { q: 'How many bits is every base RISC-V instruction?', choices: ['16', '32', '64', 'Variable'], answer: 1, why: 'Fixed 32-bit instructions (the C extension adds 16-bit ones, but not in the base ISA).' },
  { q: 'Which format do stores use?', choices: ['R', 'I', 'S', 'U'], answer: 2, why: 'S-type: no rd, and the immediate is split around rs2/rs1.' },
  { q: '`lw x5, 12(x2)` reads memory at', choices: ['x2 + 3', 'x2 + 12', 'x2 × 12', 'x5 + 12'], answer: 1, why: 'Byte addressing: offset 12 bytes. (A slide glosses this as x2 + 3, which is wrong.)' },
  { q: '`add` and `sub` differ in', choices: ['opcode', 'funct3', 'funct7', 'rd'], answer: 2, why: 'Both are opcode 0110011, funct3 000; sub has funct7 0100000.' },
  { q: 'Range of a 12-bit I-type immediate', choices: ['0 … 4095', '−2048 … 2047', '−4096 … 4095', '−1024 … 1023'], answer: 1, why: '12-bit 2’s complement.' },
  { q: 'Which pair loads the constant 0x12345678 into x5?', choices: ['lui x5, 0x12345 ; addi x5, x5, 0x678', 'addi x5, x0, 0x12345678', 'lui x5, 0x678 ; addi x5, x5, 0x12345', 'li x5, 0x12345'], answer: 0, why: 'lui sets the upper 20 bits; addi adds the low 12 (0x678 has bit 11 = 0, so no adjustment).' },
  { q: '`ret` is shorthand for', choices: ['jal x0, ra', 'jalr x0, 0(ra)', 'jalr ra, 0(x0)', 'beq ra, x0, 0'], answer: 1, why: 'Jump to the address in ra and discard the link (rd = x0).' },
  { q: 'Branch offsets are counted in units of', choices: ['1 byte with bit 0 stored', '2 bytes (bit 0 implicit)', '4 bytes', 'instructions'], answer: 1, why: 'Bit 0 is always 0 and not stored, so the reach is ±4 KB.' },
  { q: 'In little-endian order the word 0xAABBCCDD at address 0 has which byte at address 0?', choices: ['AA', 'BB', 'CC', 'DD'], answer: 3, why: 'Least significant byte at the lowest address.' },
  { q: 'Which register holds the ecall service number?', choices: ['a0', 'a7', 'ra', 't0'], answer: 1, why: 'a7 = code (1, 4, 5, 10); a0 = argument / result.' },
  { q: '`.word` and `.asciz` are executed by the CPU.', choices: ['True', 'False'], answer: 1, why: 'They are assembler directives: they reserve and initialize data and never become instructions.' },
  { q: 'A non-leaf procedure must save which register before calling another?', choices: ['sp', 'a0', 'ra', 'x0'], answer: 2, why: 'The inner jal overwrites ra, so the outer return address would be lost.' },
  { q: 'How do you compute NOT x6 into x5?', choices: ['not is a real instruction', 'xori x5, x6, -1', 'sub x5, x0, x6', 'andi x5, x6, 0'], answer: 1, why: 'XOR with all 1s inverts each bit. (sub x0 − x6 gives the 2’s complement negation instead.)' },
  { q: 'Which joins object files and libraries into an executable?', choices: ['Assembler', 'Linker', 'Loader', 'Compiler'], answer: 1, why: 'The loader then copies the executable into memory and starts it.' },
  { q: 'The `slli x5, x6, 3` instruction computes', choices: ['x6 + 3', 'x6 × 3', 'x6 × 8', 'x6 / 8'], answer: 2, why: 'Shift left by 3 = multiply by 2³.' },
]
