import type { Card } from '../../types'

export const cards: Card[] = [
  { front: 'CPU time (three forms)', back: 'Cycles × period = cycles / rate = IC × CPI / rate' },
  { front: 'Relative performance', back: 'Perf_X / Perf_Y = Time_Y / Time_X = n; X is n× faster.' },
  { front: 'What sets IC, CPI, clock?', back: 'IC: program, compiler, ISA. CPI: organization and instruction mix. Clock: technology and critical path.' },
  { front: 'Average CPI formula', back: 'Σ CPIᵢ × ICᵢ / IC_total (weighted average by instruction mix).' },
  { front: 'Amdahl’s law', back: 'Speedup = 1 / ((1 − p) + p/n). Limit as n → ∞ is 1/(1 − p).' },
  { front: 'Response time vs throughput', back: 'Response time: how long one task takes. Throughput: tasks completed per unit time.' },
  { front: 'Computer B: needs 1.2× A’s cycles and must run in 6 s; A = 10 s at 2 GHz. B’s clock?', back: '1.2 × 20×10⁹ / 6 = 4 GHz' },
  { front: 'CPI with branch mispredictions', back: 'CPI = base CPI + (branch fraction × misprediction rate × penalty)' },
]
