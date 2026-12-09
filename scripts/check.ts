// npm run check: compiles every MDX file (lessons, practice, cheat sheets) and runs
// every visualizer self-check (*.check.ts), which compare simulator output with
// worked answers from the slides.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { pathToFileURL } from 'node:url'
import { compile } from '@mdx-js/mdx'
import remarkMath from 'remark-math'
import remarkGfm from 'remark-gfm'
import rehypeKatex from 'rehype-katex'
import type { Check } from '../src/lib/check'

const root = join(import.meta.dirname, '..', 'src')

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })
}

const files = walk(root)
let failed = 0
let passed = 0

for (const f of files.filter((p) => p.endsWith('.mdx'))) {
  try {
    await compile(readFileSync(f, 'utf8'), { remarkPlugins: [remarkGfm, remarkMath], rehypePlugins: [[rehypeKatex, { throwOnError: true, strict: false }]] })
    passed++
  } catch (e) {
    failed++
    console.error(`✗ MDX ${relative(root, f)}: ${(e as Error).message}`)
  }
}
console.log(`MDX: ${passed} file(s) compiled${failed ? `, ${failed} failed` : ''}`)

let nChecks = 0
for (const f of files.filter((p) => p.endsWith('.check.ts'))) {
  const mod = (await import(pathToFileURL(f).href)) as { checks: Check[] }
  for (const c of mod.checks) {
    nChecks++
    try {
      c.run()
      console.log(`✓ ${relative(root, f)} · ${c.name}`)
    } catch (e) {
      failed++
      console.error(`✗ ${relative(root, f)} · ${c.name}: ${(e as Error).message}`)
    }
  }
}

// Data sanity: every quiz answer index points at a real choice.
for (const f of files.filter((p) => p.endsWith('quiz.ts'))) {
  const { quiz } = (await import(pathToFileURL(f).href)) as { quiz: { q: string; choices: string[]; answer: number }[] }
  quiz.forEach((q, i) => {
    if (!(q.answer >= 0 && q.answer < q.choices.length)) {
      failed++
      console.error(`✗ ${relative(root, f)} question ${i + 1}: answer index out of range`)
    }
  })
}

console.log(`${nChecks} visualizer check(s) run. ${failed ? `${failed} FAILED` : 'All passed.'}`)
process.exit(failed ? 1 : 0)
