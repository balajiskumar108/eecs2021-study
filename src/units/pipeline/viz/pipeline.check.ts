import { eq, type Check } from '../../../lib/check'
import { loopPattern, parseProgram, predict, schedule } from './pipeline'

// Module 7 Part 2, slide 34 exercise.
const slideExercise = parseProgram(`
lw x8, 4(x4)
sw x5, 0(x8)
lw x6, 4(x2)
sub x7, x6, x4
sw x6, 0(x7)`)

// Textbook code-scheduling example (a = b + e; c = b + f), 13 → 11 cycles.
const unscheduled = parseProgram(`
ld x1, 0(x31)
ld x2, 8(x31)
add x3, x1, x2
sd x3, 24(x31)
ld x4, 16(x31)
add x5, x1, x4
sd x5, 32(x31)`)
const scheduled = parseProgram(`
ld x1, 0(x31)
ld x2, 8(x31)
ld x4, 16(x31)
add x3, x1, x2
sd x3, 24(x31)
add x5, x1, x4
sd x5, 32(x31)`)

export const checks: Check[] = [
  { name: 'Slide exercise: 25 sequential, 9 ideal', run: () => { const s = schedule(slideExercise, true); eq(s.sequentialCycles, 25); eq(s.idealCycles, 9) } },
  { name: 'Slide exercise: 15 cycles without forwarding', run: () => eq(schedule(slideExercise, false).totalCycles, 15) },
  { name: 'Slide exercise: 11 cycles with forwarding', run: () => eq(schedule(slideExercise, true).totalCycles, 11) },
  { name: 'Code scheduling: 13 cycles before, 11 after', run: () => { eq(schedule(unscheduled, true).totalCycles, 13); eq(schedule(scheduled, true).totalCycles, 11) } },
  {
    name: 'Each row has exactly one of each stage',
    run: () => { for (const r of schedule(slideExercise, false).rows) for (const st of ['IF', 'ID', 'EX', 'MEM', 'WB']) eq(r.cells.filter((c) => c === st).length, 1, st) },
  },
  {
    name: 'Loop of 5, run 3 times: 1-bit misses twice per loop, 2-bit once',
    run: () => {
      const pat = loopPattern(5, 3)
      const miss = (k: '1-bit' | '2-bit') => predict(k, pat).filter((r) => !r.correct).length
      eq(miss('1-bit'), 5) // first loop only misses on exit: 1 + 2 + 2
      eq(miss('2-bit'), 3)
    },
  },
]
