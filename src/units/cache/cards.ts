import type { Card } from '../../types'

export const cards: Card[] = [
  { front: 'Temporal vs spatial locality', back: 'Temporal: reuse the same item soon. Spatial: use nearby items soon.' },
  { front: 'Cache line contents', back: 'Valid bit · tag · data block (plus dirty bit in write-back).' },
  { front: 'Address fields: direct mapped', back: 'tag | line | offset. Line = block mod number of lines.' },
  { front: 'Address fields: set associative', back: 'tag | set | offset. Set = block mod number of sets; sets = lines / ways.' },
  { front: 'Address fields: fully associative', back: 'tag | offset (no index; compare all tags).' },
  { front: 'Field widths', back: 'offset = log₂(block size), index = log₂(lines or sets), tag = address bits − index − offset' },
  { front: 'The four Cs', back: 'Compulsory (first access), capacity (too small), conflict (same set), coherence (other core wrote).' },
  { front: 'AMAT', back: 'hit time + miss rate × miss penalty' },
  { front: 'Two-level AMAT', back: 't_L1 + m_L1 × (t_L2 + m_L2 × t_mem)' },
  { front: 'Write-through vs write-back', back: 'Through: every write goes to memory too (needs write buffer). Back: write the cache only, mark dirty, write on eviction.' },
  { front: 'Write-allocate vs write-around', back: 'On a write miss: allocate fetches the block into the cache; around writes memory directly and skips the cache.' },
  { front: '2 KB direct-mapped, 64 B blocks, 16-bit addresses', back: '32 lines: 5 tag | 5 line | 6 word' },
  { front: 'Why not make every cache fully associative?', back: 'Needs a comparator per line: more hardware, more power and a slower hit.' },
  { front: 'Memory hierarchy order', back: 'Registers → L1 → L2 (SRAM) → main memory (DRAM) → disk/SSD → remote storage' },
]
