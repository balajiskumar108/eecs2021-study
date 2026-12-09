/** Tiny assertion helpers for the visualizer self-checks (run by `npm run check`). */
export type Check = { name: string; run: () => void }

export function eq<T>(actual: T, expected: T, what = 'value'): void {
  const a = JSON.stringify(actual)
  const e = JSON.stringify(expected)
  if (a !== e) throw new Error(`${what}: expected ${e}, got ${a}`)
}

export function near(actual: number, expected: number, tol = 1e-6, what = 'value'): void {
  if (Math.abs(actual - expected) > tol) throw new Error(`${what}: expected ≈${expected}, got ${actual}`)
}
