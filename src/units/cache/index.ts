import type { Unit } from '../../types'
import Lesson from './lesson.mdx'
import Practice from './practice.mdx'
import Cheatsheet from './cheatsheet.mdx'
import { quiz } from './quiz'
import { cards } from './cards'
import { viz } from './viz'

export const unit: Unit = {
  slug: 'cache',
  num: '8',
  title: 'Memory and cache',
  blurb: 'Memory hierarchy, locality, direct/set/fully associative mapping, misses, write policies, AMAT.',
  exam: 'Module 8 · final',
  slides: ['Module8_Memory-Cache.pdf'],
  Lesson,
  Practice,
  Cheatsheet,
  quiz,
  cards,
  viz,
}
