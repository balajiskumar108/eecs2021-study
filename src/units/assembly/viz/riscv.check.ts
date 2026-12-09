import { eq, type Check } from '../../../lib/check'
import { decode, encode } from './riscv'

// Known encodings: the slide example plus standard assembler output.
const known: [string, string][] = [
  ['add x9, x20, x21', '0x015A04B3'], // Module 3 slides
  ['lw x5, 8(x10)', '0x00852283'], // Module 3 slide 34: 000000001000 01010 010 00101 0000011
  ['sw x5, 8(x10)', '0x00552423'],
  ['addi x0, x0, 0', '0x00000013'], // nop
  ['ret', '0x00008067'], // jalr x0, 0(x1)
  ['jal x0, 0', '0x0000006F'],
  ['beq x0, x0, 0', '0x00000063'],
  ['lui x5, 1', '0x000012B7'],
  ['sub x5, x6, x7', '0x407302B3'],
  ['addi sp, sp, -16', '0xFF010113'],
  ['ld x9, 64(x22)', '0x040B3483'],
  ['bne x10, x11, -8', '0xFEB51CE3'],
  ['jal ra, 2048', '0x001000EF'],
  ['ecall', '0x00000073'],
]

export const checks: Check[] = [
  ...known.map(([asm, hex]) => ({ name: `${asm} = ${hex}`, run: () => eq(encode(asm).hex, hex, asm) })),
  {
    name: 'decode(encode(x)) round-trips',
    run: () => {
      for (const asm of ['add x9, x20, x21', 'bne x10, x11, -8', 'jal x1, -2048', 'sd x5, -24(x2)', 'srai x3, x4, 7', 'lui x7, 74565', 'blt x1, x2, 4094']) {
        eq(encode(decode(encode(asm).word)).hex, encode(asm).hex, asm)
      }
    },
  },
  { name: 'B offsets must be even', run: () => { let threw = false; try { encode('beq x1, x2, 3') } catch { threw = true } eq(threw, true) } },
]
