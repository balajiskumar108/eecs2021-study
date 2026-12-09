import { Link } from 'react-router-dom'
import { units } from '../units'
import { load, clearAll } from '../lib/storage'
import { quizKey, type QuizRecord } from '../components/Quiz'

export function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>EECS 2021 Computer Organization</h1>
        <p className="lead">
          How software becomes hardware behaviour, and how every design choice is judged by performance. One unit per module: a short
          lesson, step-through visualizers, practice questions with hints and solutions, a quiz, flashcards and a printable cheat sheet.
        </p>
        <div className="eq">
          CPU time = Instruction count × CPI × Clock period
        </div>
        <p className="muted small">
          Each factor belongs to a layer: instruction count to the ISA and compiler (Unit 3), CPI to the organization (Units 7–8), clock
          period to logic and technology (Units 1, 6). <Link to="/big-picture">See how the course fits together →</Link>
        </p>
      </section>

      <section className="unit-grid">
        {units.map((u) => {
          const rec = load<QuizRecord | null>(quizKey(u.slug), null)
          return (
            <Link key={u.slug} to={`/unit/${u.slug}`} className="unit-card">
              <span className="unit-num">{u.num}</span>
              <h2>{u.title}</h2>
              <p>{u.blurb}</p>
              <div className="unit-meta">
                <span>{u.viz.length} visualizer{u.viz.length === 1 ? '' : 's'}</span>
                <span>{u.quiz.length} quiz Qs</span>
                <span>{u.cards.length} cards</span>
                {rec && (
                  <span className="best">
                    Best {rec.best}/{rec.total}
                  </span>
                )}
              </div>
            </Link>
          )
        })}
      </section>

      <section className="assess">
        <h2>Assessment at a glance</h2>
        <p className="muted small">From the Fall 2026 course outline (Module 1 slides). Check eClass for the current version.</p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Component</th>
                <th>When</th>
                <th>Weight</th>
                <th>Covers</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Labs A–D (programming + in-lab quiz)</td><td>Weeks 3–6</td><td>12%</td><td>Units 2–3, 64-bit RISC-V simulator</td></tr>
              <tr><td>Labtest (Midterm A)</td><td>Week 6/7</td><td>16%</td><td>Assembly programming</td></tr>
              <tr><td>Midterm B (written)</td><td>Week 7/8</td><td>20%</td><td>Units 1–5</td></tr>
              <tr><td>Labs K–N</td><td>Weeks 9–12</td><td>12%</td><td>32-bit RISC-V boards (Unit 9)</td></tr>
              <tr><td>Final exam (3 h, cumulative)</td><td>Exam period</td><td>40%</td><td>Everything</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <p className="muted small reset">
        Quiz scores and flashcard progress live only in this browser.{' '}
        <button
          type="button"
          className="linklike"
          onClick={() => {
            if (window.confirm('Clear all saved quiz scores and flashcard progress?')) {
              clearAll()
              window.location.reload()
            }
          }}
        >
          Reset progress
        </button>
      </p>
    </div>
  )
}
