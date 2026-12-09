import type { Unit } from '../../types'
import Lesson from './lesson.mdx'
import Practice from './practice.mdx'
import Cheatsheet from './cheatsheet.mdx'
import { quiz } from './quiz'
import { cards } from './cards'
import { viz } from './viz'

export const unit: Unit = {
  slug: 'esp32',
  num: '9',
  title: 'ESP32-C3 lab chip',
  blurb: 'The whole course on one real RISC-V chip: ISA, pipeline, clock, cache and memory from the datasheet.',
  exam: 'Datasheet · labs T2 and K–N',
  slides: ['esp32-c3_datasheet_en.pdf'],
  Lesson,
  Practice,
  Cheatsheet,
  quiz,
  cards,
  viz,
}
