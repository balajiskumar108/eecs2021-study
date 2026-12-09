import type { Unit } from '../../types'
import Lesson from './lesson.mdx'
import Practice from './practice.mdx'
import Cheatsheet from './cheatsheet.mdx'
import { quiz } from './quiz'
import { cards } from './cards'
import { viz } from './viz'

export const unit: Unit = {
  slug: 'intro',
  num: '1',
  title: 'Introduction',
  blurb: 'Architecture vs organization, the eight great ideas, abstraction levels, Moore’s law and the clock.',
  exam: 'Module 1 · midterm B and final',
  slides: ['1_Introduction-CourseCompOrganization.pdf'],
  Lesson,
  Practice,
  Cheatsheet,
  quiz,
  cards,
  viz,
}
