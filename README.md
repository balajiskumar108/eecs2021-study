# EECS 2021 Study

An unofficial study site for **EECS 2021 Computer Organization** (RISC-V, Patterson & Hennessy) at York University, built for a cumulative final.

**Live site:** https://balajiskumar108.github.io/eecs2021-study/

> Unofficial study aid. Not affiliated with York University or the course instructor. It may contain mistakes; where it disagrees with the official course material, the official material wins.

## What's in each unit

- A short **lesson** that follows the lecture slides, with the slide errata flagged
- **Step-through visualizers** that run the real algorithm (base conversion, instruction encoder/decoder, IEEE-754 explorer, ripple-carry adder, flip-flops, pipeline diagram with hazards and forwarding, branch predictors, cache simulator, and more)
- **Practice questions**, each with a hint and a solution revealed on demand
- A **quiz** with explanations (best score saved)
- **Flashcards** that surface your weakest cards first
- A one-page **printable cheat sheet**
- Links to the original **slides** (see below)

Quiz scores and flashcard progress are saved in your browser (`localStorage`). Nothing is stored on a server.

| Unit | Topic | Slides |
|---|---|---|
| 1 | Introduction | Module 1 |
| 2 | Number systems | Module 2 |
| 3 | RISC-V assembly | Module 3, parts 1 and 2 |
| 4 | Performance | Module 4 |
| 5 | Floating point | Module 5 |
| 6 | Digital logic | Module 6 |
| 7 | Datapath and pipelining | Module 7, parts 1 and 2 |
| 8 | Memory and cache | Module 8 |
| 9 | ESP32-C3 lab chip | ESP32-C3 datasheet |

The **Map** page explains how the units fit together, gives a final-exam game plan and lists slide errata.

## Tech

Vite + React + TypeScript. Lessons, practice and cheat sheets are MDX with KaTeX math (`$...$`) and `<Hint>`, `<Solution>`, `<Callout>` components. Each unit lives in `src/units/<slug>/`:

```
lesson.mdx  practice.mdx  cheatsheet.mdx   # content
quiz.ts  cards.ts                          # plain data
viz/                                       # visualizers + their logic
viz/*.check.ts                             # self-checks against worked answers from the slides
index.ts                                   # unit metadata
```

Every simulator has a companion `*.check.ts` that compares its output with known answers (for example the slide's pipeline exercise: 25 / 9 / 15 / 11 cycles, the cache trace 1 5 1 7 7 → M M H M H, `add x9, x20, x21` = `0x015A04B3`).

## Commands

Node 20+.

```bash
npm install
npm run dev      # http://localhost:5173/eecs2021-study/
npm run lint
npm run check    # compiles every MDX file and runs the visualizer self-checks
npm run build    # production build in dist/
```

## Deployment

Every push to `main` runs lint, checks and build, then publishes to GitHub Pages (`.github/workflows/deploy.yml`). In the repo settings, Pages → Source must be **GitHub Actions**. The base path is the repository name; set `BASE_PATH=/` for a user site or custom domain.

## Slides

The lecture PDFs belong to the instructor and are **not committed** (`public/pdf/*.pdf` is in `.gitignore`). Each unit's Slides tab links a PDF only if it exists in `public/pdf/`, so put your copies there to get working links in your local build.
