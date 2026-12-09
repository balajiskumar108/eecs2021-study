import type { Unit } from '../../types'
import Lesson from './lesson.mdx'
import Practice from './practice.mdx'
import Cheatsheet from './cheatsheet.mdx'
import { quiz } from './quiz'
import { cards } from './cards'
import { viz } from './viz'

export const unit: Unit = {
  slug: 'pipeline',
  num: '7',
  title: 'Datapath and pipelining',
  blurb: 'Single-cycle datapath and control, the 5-stage pipeline, hazards, forwarding, branch prediction.',
  exam: 'Module 7 (parts 1 and 2) · final',
  slides: ['Module7-RISCV-OrganizationPipelining-P1.pdf', 'Module7_RiscV-OrganizationPipelining-P2-26-11.pdf'],
  Lesson,
  Practice,
  Cheatsheet,
  quiz,
  cards,
  viz,
}
