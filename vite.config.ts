import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import remarkMath from 'remark-math'
import remarkGfm from 'remark-gfm'
import rehypeKatex from 'rehype-katex'

// The site is served from https://<user>.github.io/<repo>/, so assets need the repo name as base.
// Override with BASE_PATH=/ for a user site or a custom domain.
const base = process.env.BASE_PATH ?? '/eecs2021-study/'

export default defineConfig({
  base,
  build: { chunkSizeWarningLimit: 1200 },
  plugins: [
    { enforce: 'pre', ...mdx({ remarkPlugins: [remarkGfm, remarkMath], rehypePlugins: [rehypeKatex], providerImportSource: undefined }) },
    react({ include: /\.(mdx|tsx|ts)$/ }),
  ],
})
