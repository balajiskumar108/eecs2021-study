import type { Unit } from '../../types'
import Lesson from './lesson.mdx'
import Practice from './practice.mdx'
import Cheatsheet from './cheatsheet.mdx'
import { quiz } from './quiz'
import { cards } from './cards'
import { viz } from './viz'

export const unit: Unit = {
  slug: 'numbers',
  num: '2',
  title: 'Number systems',
  blurb: 'Bases 2/8/10/16, conversions, binary arithmetic, sign-and-magnitude, 1’s and 2’s complement.',
  exam: 'Module 2 · labs A–D, midterm B, final',
  slides: ['2_Number Systems.pdf'],
  Lesson,
  Practice,
  Cheatsheet,
  quiz,
  cards,
  viz,
}
