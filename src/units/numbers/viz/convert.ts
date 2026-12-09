export const DIGITS = '0123456789ABCDEF'

export type DivStep = { n: number; q: number; r: number; digit: string }

/** Decimal to base b by repeated division. Remainders read bottom to top give the answer. */
export function repeatedDivision(n: number, base: number): { steps: DivStep[]; result: string } {
  if (!Number.isInteger(n) || n < 0) throw new Error('Enter a non-negative whole number')
  if (base < 2 || base > 16) throw new Error('Base must be 2 to 16')
  const steps: DivStep[] = []
  let cur = n
  do {
    const q = Math.floor(cur / base)
    const r = cur % base
    steps.push({ n: cur, q, r, digit: DIGITS[r] })
    cur = q
  } while (cur > 0)
  return { steps, result: steps.map((s) => s.digit).reverse().join('') }
}

export type PosTerm = { digit: string; value: number; position: number; weight: number; contribution: number }

/** Any base to decimal by positional value: sum of digit × base^position. */
export function positionalValue(text: string, base: number): { terms: PosTerm[]; total: number } {
  const s = text.trim().toUpperCase()
  if (!s) throw new Error('Enter a number')
  const terms = [...s].map((ch, i) => {
    const value = DIGITS.indexOf(ch)
    if (value < 0 || value >= base) throw new Error(`"${ch}" is not a base-${base} digit`)
    const position = s.length - 1 - i
    const weight = base ** position
    return { digit: ch, value, position, weight, contribution: value * weight }
  })
  return { terms, total: terms.reduce((t, x) => t + x.contribution, 0) }
}

/** Group binary digits from the right: 4 for hex, 3 for octal. */
export function groupBinary(bin: string, size: 3 | 4): { groups: string[]; digits: string } {
  const padded = bin.padStart(Math.ceil(bin.length / size) * size, '0')
  const groups = padded.match(new RegExp(`.{${size}}`, 'g')) ?? []
  return { groups, digits: groups.map((g) => DIGITS[parseInt(g, 2)]).join('') }
}

export function toBits(value: number, bits: number): string {
  const mask = 2 ** bits
  return (((value % mask) + mask) % mask).toString(2).padStart(bits, '0')
}

export type SignedForms = { signMag: string | null; ones: string | null; twos: string | null }

/** The three signed encodings of a value in n bits (null when out of range). */
export function signedForms(value: number, bits: number): SignedForms {
  const maxMag = 2 ** (bits - 1) - 1
  const inSym = Math.abs(value) <= maxMag
  const signMag = inSym ? (value < 0 ? '1' : '0') + toBits(Math.abs(value), bits - 1) : null
  const ones = inSym ? (value < 0 ? invert(toBits(-value, bits)) : toBits(value, bits)) : null
  const twos = value >= -(maxMag + 1) && value <= maxMag ? toBits(value, bits) : null
  return { signMag, ones, twos }
}

export function invert(bits: string): string {
  return [...bits].map((b) => (b === '0' ? '1' : '0')).join('')
}

/** Value of a bit pattern read as n-bit 2's complement. */
export function fromTwos(bits: string): number {
  const u = parseInt(bits, 2)
  return bits[0] === '1' ? u - 2 ** bits.length : u
}
