import { eq, type Check } from '../../../lib/check'
import { fromTwos, groupBinary, positionalValue, repeatedDivision, signedForms } from './convert'

// Expected values are the worked examples from the Number Systems slides.
export const checks: Check[] = [
  { name: '45 → binary 101101 (slide 7)', run: () => eq(repeatedDivision(45, 2).result, '101101') },
  { name: '45 → hex 2D (slide 8)', run: () => eq(repeatedDivision(45, 16).result, '2D') },
  { name: '84 → binary 1010100, hex 54 (slides 10, 12)', run: () => { eq(repeatedDivision(84, 2).result, '1010100'); eq(repeatedDivision(84, 16).result, '54') } },
  { name: '(11010)₂ = 26, (1327)₈ = 727, (3A7)₁₆ = 935', run: () => { eq(positionalValue('11010', 2).total, 26); eq(positionalValue('1327', 8).total, 727); eq(positionalValue('3a7', 16).total, 935) } },
  { name: '10101100₂ = AC₁₆, 101110₂ = 56₈', run: () => { eq(groupBinary('10101100', 4).digits, 'AC'); eq(groupBinary('101110', 3).digits, '56') } },
  { name: '−3 in 4 bits: 1011 / 1100 / 1101', run: () => eq(signedForms(-3, 4), { signMag: '1011', ones: '1100', twos: '1101' }) },
  { name: '−8 fits only in 2’s complement', run: () => eq(signedForms(-8, 4), { signMag: null, ones: null, twos: '1000' }) },
  { name: '1110 as 4-bit 2’s complement is −2', run: () => eq(fromTwos('1110'), -2) },
]
