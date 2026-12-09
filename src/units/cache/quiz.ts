import type { QuizQuestion } from '../../types'

export const quiz: QuizQuestion[] = [
  { q: 'A loop counter reused every iteration is an example of', choices: ['Spatial locality', 'Temporal locality', 'A conflict miss', 'Write-back'], answer: 1, why: 'The same item is used again soon.' },
  { q: 'Walking through an array element by element mainly exploits', choices: ['Temporal locality', 'Spatial locality', 'Associativity', 'Coherence'], answer: 1, why: 'Neighbouring addresses come in the same block.' },
  { q: 'In a direct-mapped cache with 16 lines, memory block 37 goes to line', choices: ['2', '5', '37', 'Any line'], answer: 1, why: '37 mod 16 = 5.' },
  { q: '16-bit addresses, 2 KB direct-mapped cache, 64-byte blocks. Tag bits?', choices: ['4', '5', '6', '11'], answer: 1, why: '32 lines → 5 index bits, 6 offset bits, 16 − 11 = 5 tag bits.' },
  { q: 'Which miss happens no matter how large the cache is?', choices: ['Compulsory', 'Capacity', 'Conflict', 'Coherence'], answer: 0, why: 'The first access to a block always misses.' },
  { q: 'Increasing associativity mainly reduces', choices: ['Compulsory misses', 'Conflict misses', 'Hit time', 'Block size'], answer: 1, why: 'More places for a block means fewer collisions (hit time usually rises a little).' },
  { q: 'Hit time 4 ns, miss rate 5%, miss penalty 100 ns. AMAT?', choices: ['5 ns', '9 ns', '104 ns', '9.5 ns'], answer: 1, why: '4 + 0.05 × 100.' },
  { q: 'A fully associative cache has no index field.', choices: ['True', 'False'], answer: 0, why: 'A block can go anywhere, so the address is just tag + offset and every tag is compared.' },
  { q: 'The dirty bit is used by', choices: ['Write-through', 'Write-back', 'Write-around', 'Direct mapping'], answer: 1, why: 'It marks lines that must be written to memory when evicted.' },
  { q: 'The cache trace 1, 5, 1, 7, 7 on a 2-line LRU cache gives', choices: ['2 misses, 3 hits', '3 misses, 2 hits', '4 misses, 1 hit', '5 misses'], answer: 1, why: 'M M H M H; 7 evicts 5, the LRU line.' },
  { q: 'Number of sets in a 32 KB, 4-way cache with 64-byte blocks', choices: ['512', '128', '256', '64'], answer: 1, why: '32768/64 = 512 lines; 512/4 = 128 sets.' },
  { q: 'Write-around means', choices: ['Writes update cache and memory', 'Write misses go straight to memory without loading the block', 'Only dirty blocks are written', 'Writes are buffered'], answer: 1, why: 'Also called no-write-allocate.' },
  { q: 'LRU replacement evicts', choices: ['The most recently used line', 'The line used the longest time ago', 'A random line', 'The oldest line loaded'], answer: 1, why: 'Least recently used. (Oldest loaded is FIFO.)' },
]
