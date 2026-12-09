export type Precision = 'single' | 'double'
export const LAYOUT = {
  single: { exp: 8, frac: 23, bias: 127 },
  double: { exp: 11, frac: 52, bias: 1023 },
} as const

export type Kind = 'zero' | 'denormal' | 'normal' | 'infinity' | 'NaN'

export type Decoded = {
  sign: string
  exponent: string
  fraction: string
  kind: Kind
  expValue: number
  /** Unbiased exponent actually applied (1 − bias for denormals). */
  e: number
  hex: string
  value: number
  formula: string
}

/** Bit pattern of a number in IEEE-754 single or double precision. */
export function toBits(x: number, p: Precision): string {
  if (p === 'single') {
    const dv = new DataView(new ArrayBuffer(4))
    dv.setFloat32(0, x)
    return dv.getUint32(0).toString(2).padStart(32, '0')
  }
  const dv = new DataView(new ArrayBuffer(8))
  dv.setFloat64(0, x)
  return dv.getUint32(0).toString(2).padStart(32, '0') + dv.getUint32(4).toString(2).padStart(32, '0')
}

export function decodeBits(bits: string, p: Precision): Decoded {
  const L = LAYOUT[p]
  if (bits.length !== 1 + L.exp + L.frac || /[^01]/.test(bits)) throw new Error(`Need ${1 + L.exp + L.frac} bits of 0/1`)
  const sign = bits[0]
  const exponent = bits.slice(1, 1 + L.exp)
  const fraction = bits.slice(1 + L.exp)
  const expValue = parseInt(exponent, 2)
  const allOnes = 2 ** L.exp - 1
  const fracValue = [...fraction].reduce((s, b, i) => s + (b === '1' ? 2 ** -(i + 1) : 0), 0)
  const s = sign === '1' ? -1 : 1
  let kind: Kind, value: number, e: number, formula: string
  if (expValue === 0) {
    e = 1 - L.bias
    kind = fracValue === 0 ? 'zero' : 'denormal'
    value = s * fracValue * 2 ** e
    formula = kind === 'zero' ? `${s < 0 ? '−' : '+'}0` : `(−1)^${sign} × 0.${trim(fraction)}₂ × 2^${e}`
  } else if (expValue === allOnes) {
    e = 0
    kind = fracValue === 0 ? 'infinity' : 'NaN'
    value = kind === 'NaN' ? NaN : s * Infinity
    formula = kind === 'NaN' ? 'NaN (exponent all 1s, fraction ≠ 0)' : `${s < 0 ? '−' : '+'}∞ (exponent all 1s, fraction 0)`
  } else {
    e = expValue - L.bias
    kind = 'normal'
    value = s * (1 + fracValue) * 2 ** e
    formula = `(−1)^${sign} × 1.${trim(fraction)}₂ × 2^(${expValue} − ${L.bias}) = (−1)^${sign} × 1.${trim(fraction)}₂ × 2^${e}`
  }
  const hex = '0x' + (bits.match(/.{4}/g) ?? []).map((n) => parseInt(n, 2).toString(16).toUpperCase()).join('')
  return { sign, exponent, fraction, kind, expValue, e, hex, value, formula }
}

function trim(frac: string) {
  const t = frac.replace(/0+$/, '')
  return t === '' ? '0' : t
}

/** Steps to encode a decimal by hand: binary form, normalize, bias the exponent. */
export function encodeSteps(x: number, p: Precision): string[] {
  const L = LAYOUT[p]
  if (!Number.isFinite(x) || x === 0) return ['Special value: read the bit pattern directly.']
  const sign = x < 0 ? 1 : 0
  const a = Math.abs(x)
  const e = Math.floor(Math.log2(a))
  const steps = [`Sign: ${x < 0 ? 'negative' : 'positive'} → S = ${sign}`]
  const intPart = Math.floor(a)
  let frac = a - intPart
  let fbits = ''
  for (let i = 0; i < 12 && frac > 0; i++) {
    frac *= 2
    fbits += frac >= 1 ? '1' : '0'
    if (frac >= 1) frac -= 1
  }
  steps.push(`Binary: ${intPart.toString(2)}.${fbits || '0'}${frac > 0 ? '…' : ''}₂`)
  if (e < 1 - L.bias) {
    steps.push(`Too small to normalize: stored as a denormal with exponent field 0.`)
    return steps
  }
  steps.push(`Normalize: 1.xxx × 2^${e}`)
  steps.push(`Biased exponent: ${e} + ${L.bias} = ${e + L.bias} = ${(e + L.bias).toString(2).padStart(L.exp, '0')}₂`)
  steps.push(`Fraction: the bits after the leading 1, padded/rounded to ${L.frac} bits`)
  return steps
}
