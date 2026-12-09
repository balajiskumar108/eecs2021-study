import type { Unit } from '../../types'
import Lesson from './lesson.mdx'
import Practice from './practice.mdx'
import Cheatsheet from './cheatsheet.mdx'
import { quiz } from './quiz'
import { cards } from './cards'
import { viz } from './viz'

export const unit: Unit = {
  slug: 'logic',
  num: '6',
  title: 'Digital logic',
  blurb: 'Boolean algebra, gates, adders, decoders, muxes, latches, flip-flops, registers and counters.',
  exam: 'Module 6 (taught before Module 7) · final',
  slides: ['Module6_DigitalSystemsReview.pdf'],
  Lesson,
  Practice,
  Cheatsheet,
  quiz,
  cards,
  viz,
}
