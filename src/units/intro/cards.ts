import type { Card } from '../../types'

export const cards: Card[] = [
  { front: 'Architecture vs organization?', back: 'Architecture: what the machine does, visible to the programmer (the ISA, the HW/SW contract). Organization: how it is built beneath the ISA (pipeline, caches, units, control).' },
  { front: 'The CPU performance equation', back: 'CPU time = Instruction count × CPI × Clock period' },
  { front: 'The eight great ideas', back: 'Abstraction, Moore’s Law, common case fast, parallelism, pipelining, prediction, hierarchy of memories, redundancy.' },
  { front: 'Clock period formula', back: 'Clock period = 1 / clock frequency. 3 GHz → 0.333 ns.' },
  { front: 'Datapath vs control', back: 'Datapath performs operations on data; control directs the datapath, memory and I/O.' },
  { front: 'Three levels of program code', back: 'High-level language → assembly language → machine code (binary).' },
  { front: 'Power wall', back: 'Chips can’t dissipate more heat, so clock rates stopped climbing; extra transistors go to parallelism.' },
  { front: 'Memory wall', back: 'Memory speed doesn’t keep up with processor speed, so data can’t arrive fast enough. Caches are the answer.' },
  { front: 'Volatile vs non-volatile', back: 'Volatile (DRAM) loses data without power; non-volatile (disk, flash, optical) keeps it.' },
  { front: 'Transistor and binary', back: 'A transistor is a switch: ON ≈ 1, OFF ≈ 0.' },
]
