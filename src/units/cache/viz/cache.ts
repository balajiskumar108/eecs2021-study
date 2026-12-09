// Cache simulator: direct mapped (ways = 1), set associative, or fully associative (sets = 1), LRU replacement.

export type CacheConfig = {
  /** Total number of lines (blocks) in the cache. */
  lines: number
  /** Lines per set. 1 = direct mapped; lines = fully associative. */
  ways: number
  /** Block size in addressable units (bytes, or words if the trace is word-addressed). */
  blockSize: number
}

export type Line = { valid: boolean; tag: number; block: number; lastUsed: number }
export type MissKind = 'compulsory' | 'conflict' | 'capacity'
export type Access = {
  address: number
  block: number
  set: number
  tag: number
  offset: number
  hit: boolean
  missKind: MissKind | null
  way: number
  evicted: number | null
  /** Snapshot of all sets after this access. */
  state: Line[][]
}

const isPow2 = (n: number) => n > 0 && (n & (n - 1)) === 0

export function validate(c: CacheConfig): string | null {
  if (!isPow2(c.lines) || !isPow2(c.ways) || !isPow2(c.blockSize)) return 'Lines, ways and block size must be powers of 2'
  if (c.ways > c.lines) return 'Ways cannot exceed the number of lines'
  return null
}

export function simulate(c: CacheConfig, addresses: number[]): Access[] {
  const err = validate(c)
  if (err) throw new Error(err)
  const sets = c.lines / c.ways
  const cache: Line[][] = Array.from({ length: sets }, () => Array.from({ length: c.ways }, () => ({ valid: false, tag: 0, block: -1, lastUsed: -1 })))
  const seen = new Set<number>()
  // A fully associative LRU cache of the same size, to tell capacity misses from conflict misses.
  const fa: number[] = []
  return addresses.map((address, t) => {
    const block = Math.floor(address / c.blockSize)
    const offset = address % c.blockSize
    const set = block % sets
    const tag = Math.floor(block / sets)
    const lines = cache[set]
    let way = lines.findIndex((l) => l.valid && l.tag === tag)
    const hit = way >= 0
    let evicted: number | null = null
    let missKind: MissKind | null = null
    const faIdx = fa.indexOf(block)
    const faHit = faIdx >= 0
    if (faHit) fa.splice(faIdx, 1)
    fa.push(block)
    if (fa.length > c.lines) fa.shift()
    if (!hit) {
      missKind = !seen.has(block) ? 'compulsory' : faHit ? 'conflict' : 'capacity'
      way = lines.findIndex((l) => !l.valid)
      if (way < 0) {
        way = lines.reduce((lru, l, i) => (l.lastUsed < lines[lru].lastUsed ? i : lru), 0)
        evicted = lines[way].block
      }
      lines[way] = { valid: true, tag, block, lastUsed: t }
    } else {
      lines[way].lastUsed = t
    }
    seen.add(block)
    return { address, block, set, tag, offset, hit, missKind, way, evicted, state: cache.map((s) => s.map((l) => ({ ...l }))) }
  })
}

export type Split = { tag: number; index: number; offset: number; sets: number; lines: number }

/** Address field widths for a cache: tag | index (line or set) | offset. Sizes in bytes. */
export function addressSplit(addressBits: number, cacheBytes: number, blockBytes: number, ways: number): Split {
  const lines = cacheBytes / blockBytes
  const sets = lines / ways
  const offset = Math.log2(blockBytes)
  const index = Math.log2(sets)
  return { tag: addressBits - index - offset, index, offset, sets, lines }
}

/** Average memory access time = hit time + miss rate × miss penalty. */
export function amat(hitTime: number, missRate: number, missPenalty: number): number {
  return hitTime + missRate * missPenalty
}
