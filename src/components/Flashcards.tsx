import { useMemo, useState } from 'react'
import type { Card } from '../types'
import { load, save } from '../lib/storage'
import { Rich } from './Inline'

type Stat = { seen: number; right: number; streak: number }
type Stats = Record<string, Stat>

export function cardsKey(slug: string) {
  return `cards:${slug}`
}

/** Lower is weaker. Unseen cards sit between missed cards and known cards. */
export function strength(s: Stat | undefined): number {
  if (!s || s.seen === 0) return 0.5
  return (s.right + 1) / (s.seen + 2) + 0.15 * Math.min(s.streak, 3)
}

/** Cards ordered weakest first; ties keep the authored order. */
export function orderCards(cards: Card[], stats: Stats): number[] {
  return cards
    .map((c, i) => ({ i, k: strength(stats[c.front]) }))
    .sort((a, b) => a.k - b.k || a.i - b.i)
    .map((x) => x.i)
}

export function Flashcards({ slug, cards }: { slug: string; cards: Card[] }) {
  const [stats, setStats] = useState<Stats>(() => load<Stats>(cardsKey(slug), {}))
  const [round, setRound] = useState(0)
  // The order is fixed per round so a card doesn't jump around while you answer.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const order = useMemo(() => orderCards(cards, stats), [cards, round])
  const [pos, setPos] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const done = pos >= order.length
  const card = done ? null : cards[order[pos]]
  const known = cards.filter((c) => strength(stats[c.front]) >= 0.8).length

  function mark(right: boolean) {
    if (!card) return
    const s = stats[card.front] ?? { seen: 0, right: 0, streak: 0 }
    const next = { ...stats, [card.front]: { seen: s.seen + 1, right: s.right + (right ? 1 : 0), streak: right ? s.streak + 1 : 0 } }
    setStats(next)
    save(cardsKey(slug), next)
    setFlipped(false)
    setPos((p) => p + 1)
  }

  function restart() {
    setRound((r) => r + 1)
    setPos(0)
    setFlipped(false)
  }

  return (
    <div className="flash">
      <p className="muted small">
        {cards.length} cards, weakest first. {known} feel solid. Progress is saved in this browser.
      </p>
      {done ? (
        <div className="card-done">
          <p>Round finished.</p>
          <button type="button" className="btn primary" onClick={restart}>
            Start another round
          </button>
        </div>
      ) : (
        <>
          <button type="button" className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped((f) => !f)}>
            <span className="side-label">{flipped ? 'Answer' : `Card ${pos + 1} of ${order.length}`}</span>
            <div className="card-body">
              <Rich text={flipped ? card!.back : card!.front} />
            </div>
            {!flipped && <span className="muted small">Click to flip</span>}
          </button>
          <div className="flash-actions">
            {flipped ? (
              <>
                <button type="button" className="btn bad" onClick={() => mark(false)}>
                  Missed it
                </button>
                <button type="button" className="btn good" onClick={() => mark(true)}>
                  Got it
                </button>
              </>
            ) : (
              <button type="button" className="btn" onClick={() => setFlipped(true)}>
                Show answer
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}
