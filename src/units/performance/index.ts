import type { Unit } from '../../types'
import Lesson from './lesson.mdx'
import Practice from './practice.mdx'
import Cheatsheet from './cheatsheet.mdx'
import { quiz } from './quiz'
import { cards } from './cards'
import { viz } from './viz'

export const unit: Unit = {
  slug: 'performance',
  num: '4',
  title: 'Performance',
  blurb: 'CPU time = IC × CPI × clock period, average CPI, comparing machines, Amdahl’s law.',
  exam: 'Module 4 · midterm B and final',
  slides: ['Module4_Performance.pdf'],
  Lesson,
  Practice,
  Cheatsheet,
  quiz,
  cards,
  viz,
}
