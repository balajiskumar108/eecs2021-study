export type Mix = { name: string; cpi: number; count: number }[]

export function cpuTime(ic: number, cpi: number, periodSeconds: number): number {
  return ic * cpi * periodSeconds
}

/** Weighted average CPI: Σ(CPIᵢ × ICᵢ) / Σ ICᵢ. Counts can be absolute or fractions. */
export function averageCPI(mix: Mix): { cycles: number; ic: number; cpi: number } {
  const ic = mix.reduce((s, m) => s + m.count, 0)
  const cycles = mix.reduce((s, m) => s + m.cpi * m.count, 0)
  return { cycles, ic, cpi: ic === 0 ? 0 : cycles / ic }
}

/** Amdahl's law: speedup when fraction p of the work is sped up by factor n. */
export function amdahl(p: number, n: number): number {
  return 1 / (1 - p + p / n)
}

/** CPI once branch mispredictions add a penalty. */
export function cpiWithBranches(baseCPI: number, branchFrac: number, penalty: number, accuracy: number): number {
  return baseCPI + branchFrac * (1 - accuracy) * penalty
}
