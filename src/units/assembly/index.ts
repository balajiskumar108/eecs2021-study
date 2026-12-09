import type { Unit } from '../../types'
import Lesson from './lesson.mdx'
import Practice from './practice.mdx'
import Cheatsheet from './cheatsheet.mdx'
import { quiz } from './quiz'
import { cards } from './cards'
import { viz } from './viz'

export const unit: Unit = {
  slug: 'assembly',
  num: '3',
  title: 'RISC-V assembly',
  blurb: 'Instruction formats and encoding, loads/stores, branches, procedures and the stack, complete programs with ecall.',
  exam: 'Module 3 (parts 1 and 2) · labs, labtest, midterm B, final',
  slides: ['Module3__Introduction to Assembly-updated-29-09.pdf', 'Module3__Part2_Introduction to Assembly-CompletePrograms-20-10.pdf'],
  Lesson,
  Practice,
  Cheatsheet,
  quiz,
  cards,
  viz,
}
