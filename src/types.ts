import type { ComponentType } from 'react'
import type { MDXProps } from 'mdx/types'

/** One quiz question. True/false questions use choices ['True', 'False']. */
export type QuizQuestion = {
  q: string
  choices: string[]
  /** Index into choices. */
  answer: number
  /** Shown after the quiz is submitted. */
  why: string
}

export type Card = { front: string; back: string }

export type Viz = { id: string; title: string; blurb: string; Component: ComponentType }

export type Unit = {
  slug: string
  num: string
  title: string
  /** One line for the home page. */
  blurb: string
  /** Where this unit shows up in assessments, as far as the outline says. */
  exam?: string
  /** Slide PDF file names, as they would sit in public/pdf/. */
  slides: string[]
  Lesson: ComponentType<MDXProps>
  Practice: ComponentType<MDXProps>
  Cheatsheet: ComponentType<MDXProps>
  quiz: QuizQuestion[]
  cards: Card[]
  viz: Viz[]
}
