import { eq, type Check } from '../../../lib/check'
import { decodeBits, toBits } from './ieee'

const hex = (x: number) => decodeBits(toBits(x, 'single'), 'single').hex

export const checks: Check[] = [
  { name: '−0.75 = 0xBF400000', run: () => eq(hex(-0.75), '0xBF400000') },
  { name: '0.1 = 0x3DCCCCCD (rounded)', run: () => eq(hex(0.1), '0x3DCCCCCD') },
  { name: '1.0 = 0x3F800000, exponent 127', run: () => { eq(hex(1), '0x3F800000'); eq(decodeBits(toBits(1, 'single'), 'single').expValue, 127) } },
  { name: '+∞ and NaN classes', run: () => { eq(decodeBits(toBits(Infinity, 'single'), 'single').kind, 'infinity'); eq(decodeBits(toBits(NaN, 'single'), 'single').kind, 'NaN') } },
  { name: 'Smallest single denormal = 2^−149', run: () => { const d = decodeBits('0'.repeat(31) + '1', 'single'); eq(d.kind, 'denormal'); eq(d.value, 2 ** -149) } },
  { name: 'Decoded value matches the float', run: () => { for (const x of [-0.75, 3.14159, 1e-3, 65504, -123.5]) eq(decodeBits(toBits(x, 'single'), 'single').value, Math.fround(x)) } },
  { name: 'Double 1.0 has exponent 1023', run: () => eq(decodeBits(toBits(1, 'double'), 'double').expValue, 1023) },
  { name: '0.1 + 0.2 ≠ 0.3 in double', run: () => eq(0.1 + 0.2 === 0.3, false) },
]
