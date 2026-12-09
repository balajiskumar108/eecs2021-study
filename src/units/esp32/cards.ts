import type { Card } from '../../types'

export const cards: Card[] = [
  { front: 'ESP32-C3 ISA', back: 'RV32IMC: 32-bit base integer + multiply/divide + compressed 16-bit instructions.' },
  { front: 'ESP32-C3 clock and pipeline', back: 'Up to 160 MHz (6.25 ns), four-stage pipeline.' },
  { front: 'ESP32-C3 cache geometry', back: '16 KB, 8-way, 32 B blocks → 512 lines, 64 sets; 32-bit address = 21 tag | 6 set | 5 offset.' },
  { front: 'ESP32-C3 memory', back: '384 KB ROM, 400 KB SRAM (16 KB cache), 8 KB RTC SRAM, external flash up to 16 MB.' },
  { front: 'Does the ESP32-C3 have an FPU?', back: 'No. Integer multiplier and divider only; float math runs in software.' },
  { front: '64-bit lectures vs 32-bit board', back: 'Same formats and registers; ld/sd → lw/sw, 8-byte → 4-byte elements and stack slots.' },
  { front: 'ESP32-C3 CoreMark', back: '483.27 at 160 MHz = 3.02 CoreMark/MHz.' },
]
