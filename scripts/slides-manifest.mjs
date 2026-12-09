// Writes src/slides.json: the list of slide PDFs present in public/pdf/.
// Slide links on the site are shown only for files that are actually there,
// so a deploy without the PDFs never shows broken links.
import { readdirSync, writeFileSync, existsSync } from 'node:fs'

const dir = new URL('../public/pdf/', import.meta.url)
const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.toLowerCase().endsWith('.pdf')).sort() : []
writeFileSync(new URL('../src/slides.json', import.meta.url), JSON.stringify(files, null, 2) + '\n')
console.log(`slides manifest: ${files.length} PDF(s) in public/pdf/`)
