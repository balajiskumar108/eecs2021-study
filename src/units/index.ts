import type { Unit } from '../types'
import * as intro from './intro'
import * as numbers from './numbers'
import * as assembly from './assembly'
import * as performance from './performance'
import * as floatingPoint from './floating-point'
import * as logic from './logic'
import * as pipeline from './pipeline'
import * as cache from './cache'
import * as esp32 from './esp32'

export const units: Unit[] = [intro, numbers, assembly, performance, floatingPoint, logic, pipeline, cache, esp32].map((m) => m.unit)
