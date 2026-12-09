import { Link, NavLink, useParams } from 'react-router-dom'
import { units } from '../units'
import { mdxComponents } from '../components/Mdx'
import { Quiz } from '../components/Quiz'
import { Flashcards } from '../components/Flashcards'
import slidesPresent from '../slides.json'

const TABS = [
  ['lesson', 'Lesson'],
  ['visualize', 'Visualize'],
  ['practice', 'Practice'],
  ['quiz', 'Quiz'],
  ['cards', 'Flashcards'],
  ['cheatsheet', 'Cheat sheet'],
  ['slides', 'Slides'],
] as const

const base = import.meta.env.BASE_URL

export function UnitPage() {
  const { slug, tab = 'lesson' } = useParams()
  const idx = units.findIndex((u) => u.slug === slug)
  const unit = units[idx]
  if (!unit) return <p>Unknown unit. <Link to="/">Go home</Link>.</p>
  const prev = units[idx - 1]
  const next = units[idx + 1]
  const { Lesson, Practice, Cheatsheet } = unit

  return (
    <article className="unit">
      <header className="unit-head">
        <span className="unit-num big">{unit.num}</span>
        <div>
          <h1>{unit.title}</h1>
          {unit.exam && <p className="muted small">{unit.exam}</p>}
        </div>
      </header>
      <nav className="tabs" aria-label="Unit sections">
        {TABS.map(([id, label]) => (
          <NavLink key={id} to={`/unit/${unit.slug}/${id}`} className={() => (tab === id ? 'active' : '')}>
            {label}
          </NavLink>
        ))}
      </nav>

      <section className={`tab-body ${tab}`}>
        {tab === 'lesson' && (
          <div className="prose">
            <Lesson components={mdxComponents} />
          </div>
        )}
        {tab === 'visualize' && (
          <div className="viz-list">
            {unit.viz.map((v) => (
              <section key={v.id} className="viz" id={v.id}>
                <h2>{v.title}</h2>
                <p className="muted">{v.blurb}</p>
                <v.Component />
              </section>
            ))}
          </div>
        )}
        {tab === 'practice' && (
          <div className="prose">
            <Practice components={mdxComponents} />
          </div>
        )}
        {tab === 'quiz' && <Quiz key={unit.slug} slug={unit.slug} questions={unit.quiz} />}
        {tab === 'cards' && <Flashcards key={unit.slug} slug={unit.slug} cards={unit.cards} />}
        {tab === 'cheatsheet' && (
          <div className="prose cheatsheet">
            <button type="button" className="btn print-btn" onClick={() => window.print()}>
              Print / save as PDF
            </button>
            <Cheatsheet components={mdxComponents} />
          </div>
        )}
        {tab === 'slides' && (
          <div className="prose">
            <p>The original lecture material for this unit:</p>
            <ul>
              {unit.slides.map((f) =>
                (slidesPresent as string[]).includes(f) ? (
                  <li key={f}>
                    <a href={`${base}pdf/${encodeURIComponent(f)}`} target="_blank" rel="noreferrer">
                      {f}
                    </a>
                  </li>
                ) : (
                  <li key={f}>
                    {f} <span className="muted small">(on eClass)</span>
                  </li>
                ),
              )}
            </ul>
            <p className="muted small">
              Slides belong to the course instructor and are not published with this site. To get working links on your own copy, put the PDFs
              in <code>public/pdf/</code> and rebuild.
            </p>
          </div>
        )}
      </section>

      <nav className="pager">
        {prev ? <Link to={`/unit/${prev.slug}`}>← {prev.num} {prev.title}</Link> : <span />}
        {next ? <Link to={`/unit/${next.slug}`}>{next.num} {next.title} →</Link> : <span />}
      </nav>
    </article>
  )
}
