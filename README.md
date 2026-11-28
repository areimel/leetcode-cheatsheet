# LeetCode Cheatsheet

A local study guide for technical interviews: 50 of the most commonly asked LeetCode
problems, organized by pattern, with tested solutions in Python, TypeScript and Java.
Built with [Astro Starlight](https://starlight.astro.build).

## Use it

```bash
npm install
npm run dev        # open http://localhost:4321
```

- **Sidebar** groups problems by pattern. Each pattern starts with an Overview page:
  how to recognize the pattern and a code template.
- **Each problem page** has the problem, the key insight, a hidden solution (click to
  reveal; pick Python, TypeScript or Java and the choice sticks), complexity, common
  mistakes, and 2-3 variations.
- **Progress**: mark a problem Done or Needs review at the top of its page. The home
  page shows everything at a glance. Progress is saved in your browser only.
- **Reference**: a one-page pattern cheatsheet and a Big-O table.
- **Search**: works in `npm run build && npm run preview` (Starlight's search index is
  built at build time, not in dev).

## Requirements

Node 22.18+ (built on 24), and for running the solution tests: Python 3.10+ and a JDK 17+.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` / `npm run preview` | Production build / serve it |
| `npm run verify` | Run every solution's tests in all three languages |
| `npm run verify -- two-sum` | Run tests for one problem |
| `npm run check-content` | Check every problem has its article, solutions and tests |

## Add a problem

1. Create `solutions/<slug>/` with `solution.py`, `solution.ts`, `Solution.java` and
   `test.py`, `test.ts`, `Test.java`. Copy `solutions/two-sum/` as the starting point.
2. Run `npm run verify -- <slug>` until all three pass.
3. Create `src/content/docs/patterns/<pattern>/<slug>.mdx`. Copy
   `src/content/docs/patterns/arrays-hashing/two-sum.mdx` and keep the same sections.
4. Add a link on the pattern's `index.md`.

`<slug>` is the LeetCode URL slug, e.g. `two-sum`. Full conventions are in `CLAUDE.md`;
goals and the problem list are in `PRD.md`.

## How it fits together

Solution code lives once, in `solutions/`, where it is tested. Articles contain a single
`<Solution />` tag that pulls that code into the page, so what you read is what passed.
Difficulty, the LeetCode link, complexity and the progress control are rendered from
each article's frontmatter by one shared component.
