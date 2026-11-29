# LeetCode Study Guide — project conventions

Local Astro Starlight study guide: 50 common LeetCode interview problems, organized by
pattern, with tested solutions in Python, TypeScript and Java. See `PRD.md` for the why
and the full problem list. The reader is cramming days before an interview: every page
must be fast to scan and every solution must be correct.

**Reference implementation: Two Sum.** When in doubt, copy how these files do it:
`src/content/docs/patterns/arrays-hashing/two-sum.mdx`, `solutions/two-sum/*`,
`src/content/docs/patterns/arrays-hashing/index.md`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server at http://localhost:4321 |
| `npm run build` | Production build (fails on bad frontmatter or broken imports) |
| `npm run verify` | Run every solution's tests in all three languages |
| `npm run verify -- two-sum 3sum` | Run tests for the named slugs only |
| `npm run check-content` | Check every problem has an article, 3 solutions, 3 tests, 2-3 variations |

## Layout

```
src/lib/patterns.mjs             the 14 patterns, in sidebar order (single source of truth)
src/lib/problems.ts              getProblems(): all problem entries from the docs collection
src/content.config.ts            docs schema + problem frontmatter fields
src/content/docs/patterns/<pattern>/index.md    pattern intro
src/content/docs/patterns/<pattern>/<slug>.mdx  one article per problem
src/content/docs/reference/      pattern-cheatsheet.md, big-o.md
src/components/Solution.astro    reveal + language tabs; reads solutions/<slug>/
src/components/DifficultyBadge.astro  Easy/Medium/Hard badge (use this everywhere a difficulty is shown)
src/components/ProblemMeta.astro difficulty, LeetCode link, complexity, progress toggle
src/components/PageTitle.astro   Starlight override: title + ProblemMeta on problem pages
src/components/Sidebar.astro     Starlight override: sidebar + done-ticks script
src/components/ProgressOverview.astro  home page table of all problems with status
src/scripts/progress.ts          localStorage progress API (the only code that touches storage)
solutions/_lib/{python,ts,java}/ shared ListNode / TreeNode / test helpers
solutions/<slug>/                solution + test per language
scripts/verify.mjs               test runner
scripts/check-content.mjs        content completeness check
```

`<slug>` is the LeetCode URL slug (`two-sum`, `3sum`, `lru-cache`). The article filename,
the `solutions/` folder name and the `leetcodeSlug` frontmatter field are all that slug.

## Article contract

Every problem article is `.mdx`, 60-100 lines, with exactly these sections in this order:

```mdx
---
title: Two Sum
description: One sentence saying what the problem asks.
difficulty: Easy            # Easy | Medium | Hard
leetcode: 1                 # problem number
leetcodeSlug: two-sum       # must equal the filename
time: O(n)
space: O(n)
sidebar:
  order: 1                  # position within the pattern, easiest first
# premium: true             # only if the problem is paywalled on LeetCode
---

import Solution from '@components/Solution.astro';

## The problem
Paraphrased in your own words (never copy LeetCode's text). One small example:
input, output, one line of why.

## Key insight
The one idea that cracks it, in 2-5 sentences. Start from why brute force is slow,
then the observation that removes the waste.

<Solution />

## Complexity
- **Time: O(n)** — one line of why.
- **Space: O(n)** — one line of why.

## Watch out for
1-3 bullets: the mistakes people actually make on this problem.

## Variations
### Name of variation (LeetCode N)
What changes, then **the trick** in 1-3 sentences. No code. 2-3 variations per article.
```

Rules:
- Do not add an H1, difficulty badge, LeetCode link or progress control in the article.
  `ProblemMeta` renders those from frontmatter on every problem page.
- `<Solution />` takes no props; it finds the code from the page's own slug.
- Variations must be real LeetCode problems with their number, and must be different
  problems from the 50 in `PRD.md` where possible.
- Plain language, short sentences. Explain to a smart reader who is short on time.
- In MDX, a literal `{` or `<` in prose must be inside backticks.

## Pattern intro contract

`src/content/docs/patterns/<pattern>/index.md`, 30-60 lines, frontmatter
`title: <Pattern label>`, `description`, `sidebar: { label: Overview, order: 0 }`. Sections:
`## When to reach for it` (signals in the problem statement), `## Template` (one short
Python skeleton), `## Problems in this guide` (bulleted relative links, e.g.
`[Two Sum](./two-sum/)`, each with a 5-10 word hook).

## Solution files contract

Each `solutions/<slug>/` has exactly six files:

| File | Notes |
|---|---|
| `solution.py` | Function or class with the LeetCode name in snake_case (`two_sum`). |
| `solution.ts` | Exported, camelCase (`export function twoSum`). |
| `Solution.java` | `class Solution { ... }`, or the design class (`class LRUCache`) non-public. No `package` line. |
| `test.py` | Plain `assert`s; must print `ok` at the end. `from solution import ...` |
| `test.ts` | `node:assert/strict`; `import { twoSum } from './solution.ts'` (keep the `.ts`). Print `ok`. |
| `Test.java` | `public class Test` with `main`; use `Check.eq(expected, actual)`. Print `ok`. |

- **Markers.** The page shows only the lines between a line containing `@start` and a
  line containing `@end` (`# @start`, `// @start`). Put imports of shared helpers and any
  scaffolding the reader doesn't need above `@start`. Standard-library imports the
  solution needs (`from collections import deque`, `import java.util.*;`) go inside.
- **Shown code** is the optimal interview answer: idiomatic for each language, same
  algorithm in all three, under ~40 lines, with at most a few comments on the non-obvious
  steps. No type gymnastics.
- **Shared helpers** (never redefine these per problem):
  - Python: `from ds import ListNode, TreeNode, build_list, list_to_array, build_tree, tree_to_array`
  - TypeScript: `import { ListNode, TreeNode, buildList, listToArray, buildTree, treeToArray } from '../_lib/ts/ds.ts';`
  - Java: `ListNode`, `TreeNode`, `DS.buildList/listToArray/buildTree/treeToArray`, `Check.eq`
    are on the classpath automatically.
  - Trees are built from LeetCode level-order arrays with `null`/`None` for missing nodes.
- **TypeScript runs on Node's built-in type stripping** (`node test.ts`), so no `enum`,
  `namespace` or constructor parameter properties (`constructor(private x: number)`).
- **Tests**: at least 4 cases per problem including the edge cases (empty input, single
  element, duplicates, negative numbers, whatever applies). Where any valid answer is
  accepted, normalize (sort) before comparing. Same cases in all three languages.
- A solution is not done until `npm run verify -- <slug>` prints PASS for all three.

## Progress API (`src/scripts/progress.ts`)

Client-side only. Nothing else may read or write `localStorage` for progress.

```ts
type Status = 'todo' | 'done' | 'review';
getAll(): Record<string, Status>          // keyed by problem slug
getStatus(slug: string): Status           // 'todo' when unset
setStatus(slug: string, status: Status): void   // fires PROGRESS_EVENT on window
onChange(cb: () => void): void            // same-tab changes and other-tab storage events
```

## Code rules

- DRY: check `src/components`, `src/lib` and Starlight's built-ins (`Tabs`, `TabItem`,
  `Code`, `Badge`, `Card`, `CardGrid`, `LinkCard`, `Aside`) before writing anything new.
  Anything repeated three times becomes a shared component or helper.
- Keep files under 300 lines; split by responsibility.
- Style with Starlight's CSS variables (`--sl-color-*`) so light and dark both work.
- No new npm dependencies without a strong reason.
- Dev server: `astro dev --background`; manage with `astro dev stop | status | logs`.

## Working as a subagent

- Stay inside the files you were assigned. Never run git commands; the lead commits.
- Never edit `CLAUDE.md`, `PRD.md`, `astro.config.mjs`, `src/content.config.ts`,
  `scripts/`, or `solutions/_lib/` unless that is your assigned task. If one of them
  blocks you, say so in your report.
- Report back: files written, the pasted output of the checks you ran, and anything you
  were unsure about. Say plainly if something failed or was skipped.

## Video explainers (`videos/`)

Each pattern overview and each problem gets a ~45 s vertical explainer built with
Hyperframes. **Read `videos/_kit/KIT.md` before touching a video.** Reference video:
`videos/linked-list/`. Design: `docs/superpowers/specs/2026-11-28-video-explainers-design.md`.

- `videos/_kit/` is the only place for theme, shared scenes and helpers. `videos/<slug>/`
  holds just `script.json`, `cues.json`, `assets/narration.mp3` and 4-6 scene files.
- `<slug>` is a video id: the pattern slug (`linked-list`) for an overview, or `problems/<problem slug>`
  (`problems/two-sum`) for a problem. Problem videos are namespaced because a problem slug can
  equal a pattern slug (`binary-search`). Problem videos: read `videos/_kit/docs/PROBLEM-BRIEF.md`.
- `npm run video -- <new|voice|build|check|snap|preview|render> <slug>`. A video is not done
  until `check` prints `0 errors` and the snapshots have been looked at.
- `render` writes `public/videos/<slug>.mp4` + `.jpg`; `VideoExplainer.astro` (mounted in
  `PageTitle.astro`) shows it on the matching page automatically. No per-page edits.
- Every claim on screen or in narration must come from that page's article.
- Subagents: stay in your `videos/<slug>/` folder, never edit `videos/_kit/`, never run
  `render` (the lead renders, a few at a time).
