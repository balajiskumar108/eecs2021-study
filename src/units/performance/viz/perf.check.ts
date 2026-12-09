import { near, type Check } from '../../../lib/check'
import { amdahl, averageCPI, cpiWithBranches, cpuTime } from './perf'

// Worked examples from the Module 4 (Performance) and Module 7 slides.
export const checks: Check[] = [
  { name: '2,000,000 cycles × 0.5 ns = 1 ms', run: () => near(cpuTime(2e6, 1, 0.5e-9), 1e-3, 1e-12) },
  { name: 'IC 1M, CPI 2, 1 GHz = 2 ms', run: () => near(cpuTime(1e6, 2, 1e-9), 2e-3, 1e-12) },
  { name: '70% CPI 1 + 30% CPI 3 = 1.6', run: () => near(averageCPI([{ name: 's', cpi: 1, count: 0.7 }, { name: 'c', cpi: 3, count: 0.3 }]).cpi, 1.6) },
  {
    name: 'Sequences 1 and 2: CPI 2.0 and 1.5',
    run: () => {
      near(averageCPI([{ name: 'A', cpi: 1, count: 2 }, { name: 'B', cpi: 2, count: 1 }, { name: 'C', cpi: 3, count: 2 }]).cpi, 2.0)
      near(averageCPI([{ name: 'A', cpi: 1, count: 4 }, { name: 'B', cpi: 2, count: 1 }, { name: 'C', cpi: 3, count: 1 }]).cpi, 1.5)
    },
  },
  { name: 'A (250 ps, CPI 2) vs B (500 ps, CPI 1.2): A is 1.2× faster', run: () => near(cpuTime(1, 1.2, 500e-12) / cpuTime(1, 2, 250e-12), 1.2) },
  { name: 'Amdahl p=0.7: 4 cores ≈ 2.105, 8 cores ≈ 2.581', run: () => { near(amdahl(0.7, 4), 2.1053, 1e-3); near(amdahl(0.7, 8), 2.5806, 1e-3) } },
  { name: 'Branch CPI 1 + 0.2×0.1×3 = 1.06', run: () => near(cpiWithBranches(1, 0.2, 3, 0.9), 1.06) },
]
