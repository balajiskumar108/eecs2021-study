const UNITS: [number, string][] = [[1e9, 'GHz'], [1e6, 'MHz'], [1e3, 'kHz'], [1, 'Hz']]
const TIME: [number, string][] = [[1, 's'], [1e-3, 'ms'], [1e-6, 'µs'], [1e-9, 'ns'], [1e-12, 'ps']]

/** Clock period = 1 / clock frequency. */
export function period(hz: number): number {
  return 1 / hz
}

export function fmtHz(hz: number): string {
  const [d, u] = UNITS.find(([d]) => hz >= d) ?? UNITS[UNITS.length - 1]
  return `${+(hz / d).toPrecision(4)} ${u}`
}

export function fmtTime(s: number): string {
  const [d, u] = TIME.find(([d]) => s >= d) ?? TIME[TIME.length - 1]
  return `${+(s / d).toPrecision(4)} ${u}`
}
