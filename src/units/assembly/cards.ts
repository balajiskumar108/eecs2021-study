import type { Card } from '../../types'

export const cards: Card[] = [
  { front: 'R-type fields (31 → 0)', back: 'funct7(7) · rs2(5) · rs1(5) · funct3(3) · rd(5) · opcode(7)' },
  { front: 'I-type fields', back: 'imm[11:0](12) · rs1 · funct3 · rd · opcode' },
  { front: 'S-type fields', back: 'imm[11:5] · rs2 · rs1 · funct3 · imm[4:0] · opcode. Split so rs1/rs2 stay where R-type has them.' },
  { front: 'B-type vs S-type', back: 'Same field positions, but the immediate is a branch offset with bits [12|10:5] and [4:1|11]; bit 0 is implicit. Reach ±4 KB.' },
  { front: 'U-type and J-type instructions', back: 'U: lui, auipc (20-bit upper immediate). J: jal (20-bit offset, ±1 MB).' },
  { front: '`add x9, x20, x21` in hex', back: '0x015A04B3' },
  { front: 'Load a 32-bit constant', back: 'lui rd, upper20 ; addi rd, rd, lower12. Add 1 to upper20 if bit 11 of lower12 is 1 (addi sign-extends).' },
  { front: 'Address of A[i] for a word array', back: 'base + 4 × i (byte addressed). In assembly: slli t, i, 2 ; add t, base, t' },
  { front: 'Little-endian', back: 'The least significant byte is stored at the lowest address.' },
  { front: 'ecall codes', back: 'a7 = 1 print int (a0) · 4 print string (a0 = address) · 5 read int (→ a0) · 10 exit' },
  { front: 'Directive vs instruction vs ecall', back: 'Directives (.data, .word…) guide the assembler only; instructions run on the CPU; ecall asks the environment (OS/simulator) for a service such as I/O.' },
  { front: 'Procedure call convention', back: 'Args in a0–a7, return in a0, call with jal ra. Callee saves s0–s11 it uses; t-registers are caller-saved. Non-leaf saves ra.' },
  { front: 'ret', back: 'jalr x0, 0(ra)' },
  { front: 'Design principles of RISC-V', back: 'Simplicity favours regularity · smaller is faster · good design demands good compromises.' },
  { front: 'lb vs lbu', back: 'lb sign-extends the byte to 32 bits; lbu zero-extends it.' },
  { front: 'Toolchain order', back: 'Compiler → assembler (object file) → linker (executable) → loader (into memory, start).' },
]
