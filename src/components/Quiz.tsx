import { useState } from 'react'
import type { QuizQuestion } from '../types'
import { load, save } from '../lib/storage'
import { Inline } from './Inline'

export type QuizRecord = { best: number; last: number; total: number; attempts: number }

export function quizKey(slug: string) {
  return `quiz:${slug}`
}

export function Quiz({ slug, questions }: { slug: string; questions: QuizQuestion[] }) {
  const [picked, setPicked] = useState<(number | null)[]>(() => questions.map(() => null))
  const [submitted, setSubmitted] = useState(false)
  const [record, setRecord] = useState<QuizRecord | null>(() => load<QuizRecord | null>(quizKey(slug), null))

  const score = picked.reduce<number>((s, p, i) => s + (p === questions[i].answer ? 1 : 0), 0)
  const answered = picked.filter((p) => p !== null).length

  function submit() {
    setSubmitted(true)
    const prev = load<QuizRecord | null>(quizKey(slug), null)
    const next: QuizRecord = {
      best: Math.max(prev?.best ?? 0, score),
      last: score,
      total: questions.length,
      attempts: (prev?.attempts ?? 0) + 1,
    }
    save(quizKey(slug), next)
    setRecord(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function retry() {
    setPicked(questions.map(() => null))
    setSubmitted(false)
  }

  return (
    <div className="quiz">
      <div className="quiz-head">
        {submitted ? (
          <p className="score">
            You scored <strong>{score}</strong> / {questions.length}.
          </p>
        ) : (
          <p className="muted">
            {questions.length} questions. Answer them all, then submit to see explanations.
          </p>
        )}
        {record && (
          <p className="muted small">
            Best {record.best}/{record.total} over {record.attempts} attempt{record.attempts === 1 ? '' : 's'} (saved in this browser).
          </p>
        )}
      </div>
      <ol className="questions">
        {questions.map((q, i) => {
          const isTF = q.choices.length === 2 && q.choices[0] === 'True'
          return (
            <li key={i} className="question">
              <p className="q">
                {isTF && <span className="tag">T/F</span>}
                <Inline text={q.q} />
              </p>
              <div className={`choices ${isTF ? 'tf' : ''}`}>
                {q.choices.map((c, j) => {
                  const state = !submitted
                    ? picked[i] === j
                      ? 'picked'
                      : ''
                    : j === q.answer
                      ? 'right'
                      : picked[i] === j
                        ? 'wrong'
                        : ''
                  return (
                    <button
                      key={j}
                      type="button"
                      className={`choice ${state}`}
                      disabled={submitted}
                      onClick={() => setPicked((p) => p.map((v, k) => (k === i ? j : v)))}
                    >
                      <Inline text={c} />
                    </button>
                  )
                })}
              </div>
              {submitted && (
                <p className={`why ${picked[i] === q.answer ? 'ok' : 'bad'}`}>
                  <strong>{picked[i] === q.answer ? 'Correct.' : 'Not quite.'}</strong> <Inline text={q.why} />
                </p>
              )}
            </li>
          )
        })}
      </ol>
      <div className="quiz-actions">
        {submitted ? (
          <button type="button" className="btn" onClick={retry}>
            Try again
          </button>
        ) : (
          <button type="button" className="btn primary" disabled={answered < questions.length} onClick={submit}>
            Submit ({answered}/{questions.length} answered)
          </button>
        )}
      </div>
    </div>
  )
}
