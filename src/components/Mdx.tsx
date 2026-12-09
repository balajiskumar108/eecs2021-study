import type { ReactNode } from 'react'
import type { MDXComponents } from 'mdx/types'

export function Hint({ children }: { children: ReactNode }) {
  return (
    <details className="reveal hint">
      <summary>Hint</summary>
      <div>{children}</div>
    </details>
  )
}

export function Solution({ children }: { children: ReactNode }) {
  return (
    <details className="reveal solution">
      <summary>Solution</summary>
      <div>{children}</div>
    </details>
  )
}

export function Callout({ children, kind = 'note' }: { children: ReactNode; kind?: 'note' | 'warn' | 'key' }) {
  const label = kind === 'warn' ? 'Watch out' : kind === 'key' ? 'Key idea' : 'Note'
  return (
    <aside className={`callout ${kind}`}>
      <strong>{label}</strong>
      <div>{children}</div>
    </aside>
  )
}

export const mdxComponents: MDXComponents = {
  Hint,
  Solution,
  Callout,
  table: (props) => (
    <div className="table-wrap">
      <table {...props} />
    </div>
  ),
}
