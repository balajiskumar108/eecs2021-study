import { eq, near, type Check } from '../../../lib/check'
import { addressSplit, amat, simulate } from './cache'

export const checks: Check[] = [
  {
    // Module 8 slides 10–15: two-line cache, LRU, loads from addresses 1, 5, 1, 7, 7.
    name: 'Slide trace 1,5,1,7,7: M M H M H (3 misses, 2 hits)',
    run: () => {
      const r = simulate({ lines: 2, ways: 2, blockSize: 1 }, [1, 5, 1, 7, 7])
      eq(r.map((a) => (a.hit ? 'H' : 'M')).join(''), 'MMHMH')
      eq(r[3].evicted, 5) // LRU line (5) is replaced by 7
    },
  },
  { name: '16-bit address, 2 KB direct mapped, 64 B blocks: 5 | 5 | 6', run: () => { const s = addressSplit(16, 2048, 64, 1); eq([s.tag, s.index, s.offset], [5, 5, 6]) } },
  { name: '24-bit address, 64 KB, 4 B blocks direct mapped: 8 | 14 | 2', run: () => { const s = addressSplit(24, 64 * 1024, 4, 1); eq([s.tag, s.index, s.offset], [8, 14, 2]) } },
  { name: 'AMAT 4 + 0.05 × 100 = 9 ns; 5 + 0.03 × 100 = 8 ns', run: () => { near(amat(4, 0.05, 100), 9); near(amat(5, 0.03, 100), 8) } },
  {
    name: 'Direct-mapped conflict: 0, 4, 0, 4 in a 4-line cache all miss',
    run: () => {
      const r = simulate({ lines: 4, ways: 1, blockSize: 1 }, [0, 4, 0, 4])
      eq(r.map((a) => a.missKind), ['compulsory', 'compulsory', 'conflict', 'conflict'])
      eq(simulate({ lines: 4, ways: 2, blockSize: 1 }, [0, 4, 0, 4]).filter((a) => a.hit).length, 2)
    },
  },
  { name: 'ESP32-C3 cache: 16 KB, 8-way, 32 B blocks → 64 sets, 6 index, 5 offset bits', run: () => { const s = addressSplit(32, 16384, 32, 8); eq([s.lines, s.sets, s.index, s.offset], [512, 64, 6, 5]) } },
]
