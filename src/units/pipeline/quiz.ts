import type { QuizQuestion } from '../../types'

export const quiz: QuizQuestion[] = [
  { q: 'In the single-cycle design, which instruction sets the clock period?', choices: ['add', 'beq', 'ld', 'sd'], answer: 2, why: 'A load uses every unit: 800 ps.' },
  { q: 'The ALUOp value for beq is', choices: ['00', '01', '10', '11'], answer: 1, why: '00 = add (ld/sd), 01 = subtract (beq), 10 = use funct fields (R-type).' },
  { q: 'How many cycles do 6 instructions take in an ideal 5-stage pipeline?', choices: ['6', '10', '11', '30'], answer: 1, why: 'n + k − 1 = 6 + 4.' },
  { q: 'Pipelining reduces the latency of each instruction.', choices: ['True', 'False'], answer: 1, why: 'Each instruction still takes all 5 stages; throughput improves, not latency.' },
  { q: 'With forwarding, `lw x5, 0(x6)` followed by `add x7, x5, x8` costs', choices: ['0 stalls', '1 stall', '2 stalls', '3 stalls'], answer: 1, why: 'The load-use hazard: data is ready only after MEM.' },
  { q: 'Separate instruction and data memories fix which hazard?', choices: ['Data', 'Control', 'Structural', 'None'], answer: 2, why: 'IF and MEM would otherwise fight over one memory.' },
  { q: 'ForwardA = 10 means the ALU’s first operand comes from', choices: ['The register file', 'The EX/MEM register', 'The MEM/WB register', 'The immediate'], answer: 1, why: '10 = EX/MEM (previous instruction), 01 = MEM/WB, 00 = register file.' },
  { q: 'A 1-bit predictor on a loop mispredicts how many times per loop execution (after the first)?', choices: ['0', '1', '2', '3'], answer: 2, why: 'Once at the exit, once again when the loop is re-entered.' },
  { q: 'Moving branch resolution from EX to ID reduces the misprediction penalty from', choices: ['3 to 2', '2 to 1', '1 to 0', '4 to 2'], answer: 1, why: 'Fewer wrong-path instructions have been fetched.' },
  { q: 'Why is RISC-V easy to pipeline?', choices: ['Variable-length instructions', 'Fixed 32-bit instructions, few regular formats, memory only in loads/stores', 'It has no registers', 'Many addressing modes'], answer: 1, why: 'Uniform fetch and decode, and a single MEM stage.' },
  { q: 'A 4-wide multiple-issue processor can reach a CPI of', choices: ['4', '1', '0.25', '0'], answer: 2, why: 'Up to 4 instructions finish per cycle.' },
  { q: 'Base CPI 1, 20% branches, 3-cycle penalty, 90% accurate prediction. CPI?', choices: ['1.06', '1.6', '1.3', '0.94'], answer: 0, why: '1 + 0.2 × 0.1 × 3.' },
  { q: 'Forwarding removes all data hazard stalls.', choices: ['True', 'False'], answer: 1, why: 'The load-use hazard still needs one stall (or reordering).' },
  { q: 'The pipeline register between decode and execute is', choices: ['IF/ID', 'ID/EX', 'EX/MEM', 'MEM/WB'], answer: 1, why: 'Named by the two stages it separates.' },
]
