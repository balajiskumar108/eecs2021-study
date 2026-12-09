import type { Card } from '../../types'

export const cards: Card[] = [
  { front: 'Five pipeline stages', back: 'IF fetch · ID decode/register read · EX ALU/address · MEM data memory · WB write register' },
  { front: 'Why single-cycle is slow', back: 'The clock fits the slowest instruction (load, 800 ps), so faster instructions waste time.' },
  { front: 'Main control signals', back: 'RegWrite, ALUSrc, MemRead, MemWrite, MemtoReg, Branch, ALUOp' },
  { front: 'ALUOp encoding', back: '00 add (ld/sd) · 01 subtract (beq) · 10 R-type, use funct7/funct3' },
  { front: 'Cycles for n instructions, k stages', back: 'n + k − 1 (plus stalls)' },
  { front: 'Three hazard types', back: 'Structural (resource conflict), data (RAW dependence), control (branches).' },
  { front: 'Load-use hazard', back: 'A load followed immediately by an instruction using its result: 1 stall even with forwarding.' },
  { front: 'EX hazard forwarding condition', back: 'EX/MEM.RegWrite and EX/MEM.rd ≠ 0 and EX/MEM.rd = ID/EX.rs1 (or rs2) → Forward = 10' },
  { front: 'MEM hazard forwarding condition', back: 'MEM/WB.RegWrite and MEM/WB.rd ≠ 0 and MEM/WB.rd = ID/EX.rs, and no EX hazard → Forward = 01' },
  { front: 'Stalls without forwarding (back-to-back RAW)', back: '2 stalls (write first half / read second half of WB cycle).' },
  { front: '1-bit vs 2-bit predictor', back: '1-bit flips after one miss: 2 misses per loop. 2-bit needs two misses: 1 miss per loop.' },
  { front: 'BHT vs BTB', back: 'BHT: predicted direction (taken?) per branch. BTB: cached target address.' },
  { front: 'Ways to handle control hazards', back: 'Stall, resolve early in ID, predict (static or dynamic) and flush on a miss.' },
  { front: 'Slide exercise cycle counts', back: 'Sequential 25 · ideal 9 · stalls only 15 · with forwarding 11' },
  { front: 'Pipelining: latency or throughput?', back: 'Throughput improves; each instruction’s latency stays the same (or grows slightly).' },
]
