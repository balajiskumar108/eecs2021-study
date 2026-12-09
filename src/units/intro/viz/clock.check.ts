import { eq, near, type Check } from '../../../lib/check'
import { fmtTime, period } from './clock'

export const checks: Check[] = [
  { name: '3 GHz → 0.333 ns (the slide rounds to 0.3 ns)', run: () => { near(period(3e9), 0.3333e-9, 1e-13); eq(fmtTime(period(3e9)), '333.3 ps') } },
  { name: '160 MHz (ESP32-C3) → 6.25 ns', run: () => eq(fmtTime(period(160e6)), '6.25 ns') },
  { name: '2 GHz → 0.5 ns', run: () => eq(fmtTime(period(2e9)), '500 ps') },
]
