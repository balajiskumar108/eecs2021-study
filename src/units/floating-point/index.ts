import type { Unit } from '../../types'
import Lesson from './lesson.mdx'
import Practice from './practice.mdx'
import Cheatsheet from './cheatsheet.mdx'
import { quiz } from './quiz'
import { cards } from './cards'
import { viz } from './viz'

export const unit: Unit = {
  slug: 'floating-point',
  num: '5',
  title: 'Floating point',
  blurb: 'IEEE-754 single and double, special values, rounding error, FP addition, RISC-V FP instructions.',
  exam: 'Module 5 · final',
  slides: ['Module5_Floating_Point-Arithmetic.pdf'],
  Lesson,
  Practice,
  Cheatsheet,
  quiz,
  cards,
  viz,
}
