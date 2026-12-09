import { Fragment } from 'react'

/** Renders plain text where `backticks` become inline code. Used by quiz and flashcard data. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('`') && p.endsWith('`') && p.length > 1 ? <code key={i}>{p.slice(1, -1)}</code> : <Fragment key={i}>{p}</Fragment>,
      )}
    </>
  )
}

/** Multi-line version: blank-line separated paragraphs, lines starting with "    " become a code block. */
export function Rich({ text }: { text: string }) {
  const blocks = text.split(/\n\n/)
  return (
    <>
      {blocks.map((b, i) =>
        b.split('\n').every((l) => l.startsWith('    ')) ? (
          <pre key={i}>
            <code>{b.split('\n').map((l) => l.slice(4)).join('\n')}</code>
          </pre>
        ) : (
          <p key={i}>
            <Inline text={b} />
          </p>
        ),
      )}
    </>
  )
}
